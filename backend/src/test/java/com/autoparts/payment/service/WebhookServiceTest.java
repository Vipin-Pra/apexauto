package com.autoparts.payment.service;

import com.autoparts.cart.service.CartService;
import com.autoparts.entity.Product;
import com.autoparts.exception.BadRequestException;
import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderItem;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.payment.entity.ProcessedStripeEvent;
import com.autoparts.payment.repository.ProcessedStripeEventRepository;
import com.autoparts.payment.service.impl.WebhookServiceImpl;
import com.autoparts.repository.ProductRepository;
import com.autoparts.user.entity.User;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.model.Event;
import com.stripe.model.EventDataObjectDeserializer;
import com.stripe.model.checkout.Session;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class WebhookServiceTest {

    @Mock
    private ProcessedStripeEventRepository processedStripeEventRepository;

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CartService cartService;

    @Mock
    private StripeGatewayService stripeGatewayService;

    @Mock
    private Event event;

    @Mock
    private EventDataObjectDeserializer deserializer;

    private WebhookService webhookService;

    @BeforeEach
    void setUp() {
        webhookService = new WebhookServiceImpl(
            processedStripeEventRepository,
            orderRepository,
            productRepository,
            cartService,
            stripeGatewayService,
            "whsec_test_secret"
        );
    }

    @Test
    void testInvalidSignatureThrowsBadRequest() throws SignatureVerificationException {
        when(stripeGatewayService.constructWebhookEvent(anyString(), anyString(), anyString()))
            .thenThrow(new SignatureVerificationException("Invalid signature", "sig"));

        assertThrows(BadRequestException.class, () ->
            webhookService.handleStripeWebhook("{}", "bad_sig"));
    }

    @Test
    void testDuplicateEventIsIgnoredIdempotently() throws SignatureVerificationException {
        when(stripeGatewayService.constructWebhookEvent("{}", "sig", "whsec_test_secret")).thenReturn(event);
        when(event.getId()).thenReturn("evt_duplicate_123");
        when(processedStripeEventRepository.existsByEventId("evt_duplicate_123")).thenReturn(true);

        webhookService.handleStripeWebhook("{}", "sig");

        verify(orderRepository, never()).save(any());
    }

    @Test
    void testCheckoutSessionCompletedMarksOrderPaid() throws SignatureVerificationException {
        when(stripeGatewayService.constructWebhookEvent("{}", "sig", "whsec_test_secret")).thenReturn(event);
        when(event.getId()).thenReturn("evt_123");
        when(event.getType()).thenReturn("checkout.session.completed");
        when(processedStripeEventRepository.existsByEventId("evt_123")).thenReturn(false);

        Session session = new Session();
        session.setId("cs_test_123");
        session.setPaymentIntent("pi_test_456");

        when(event.getDataObjectDeserializer()).thenReturn(deserializer);
        when(deserializer.getObject()).thenReturn(Optional.of(session));

        User user = User.builder().id(1L).email("customer@example.com").build();
        Order order = Order.builder()
            .id(1L)
            .orderNumber("ORD-123")
            .user(user)
            .stripeSessionId("cs_test_123")
            .orderStatus(OrderStatus.PENDING)
            .paymentStatus(PaymentStatus.UNPAID)
            .build();

        when(orderRepository.findByStripeSessionId("cs_test_123")).thenReturn(Optional.of(order));

        webhookService.handleStripeWebhook("{}", "sig");

        assertThat(order.getPaymentStatus()).isEqualTo(PaymentStatus.PAID);
        assertThat(order.getOrderStatus()).isEqualTo(OrderStatus.PROCESSING);
        assertThat(order.getStripePaymentIntentId()).isEqualTo("pi_test_456");
        verify(cartService).clearCart("customer@example.com");
        verify(processedStripeEventRepository).save(any(ProcessedStripeEvent.class));
    }

    @Test
    void testCheckoutSessionExpiredRestoresInventory() throws SignatureVerificationException {
        when(stripeGatewayService.constructWebhookEvent("{}", "sig", "whsec_test_secret")).thenReturn(event);
        when(event.getId()).thenReturn("evt_expired_999");
        when(event.getType()).thenReturn("checkout.session.expired");
        when(processedStripeEventRepository.existsByEventId("evt_expired_999")).thenReturn(false);

        Session session = new Session();
        session.setId("cs_expired_session");

        when(event.getDataObjectDeserializer()).thenReturn(deserializer);
        when(deserializer.getObject()).thenReturn(Optional.of(session));

        Product product = Product.builder().id(50L).stockQuantity(8).build();
        OrderItem orderItem = OrderItem.builder().product(product).quantity(2).build();

        Order order = Order.builder()
            .id(2L)
            .orderNumber("ORD-EXPIRED")
            .stripeSessionId("cs_expired_session")
            .orderStatus(OrderStatus.PENDING)
            .paymentStatus(PaymentStatus.UNPAID)
            .items(List.of(orderItem))
            .build();

        when(orderRepository.findByStripeSessionId("cs_expired_session")).thenReturn(Optional.of(order));
        when(productRepository.findByIdForUpdate(50L)).thenReturn(Optional.of(product));

        webhookService.handleStripeWebhook("{}", "sig");

        assertThat(order.getOrderStatus()).isEqualTo(OrderStatus.EXPIRED);
        assertThat(order.getPaymentStatus()).isEqualTo(PaymentStatus.FAILED);
        assertThat(product.getStockQuantity()).isEqualTo(10);
    }
}
