package com.autoparts.payment.service.impl;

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
import com.autoparts.payment.service.StripeGatewayService;
import com.autoparts.payment.service.WebhookService;
import com.autoparts.repository.ProductRepository;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.model.Event;
import com.stripe.model.EventDataObjectDeserializer;
import com.stripe.model.StripeObject;
import com.stripe.model.checkout.Session;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class WebhookServiceImpl implements WebhookService {

    private final ProcessedStripeEventRepository processedStripeEventRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final CartService cartService;
    private final StripeGatewayService stripeGatewayService;
    private final String webhookSecret;

    public WebhookServiceImpl(
        ProcessedStripeEventRepository processedStripeEventRepository,
        OrderRepository orderRepository,
        ProductRepository productRepository,
        CartService cartService,
        StripeGatewayService stripeGatewayService,
        @Value("${stripe.webhook.secret}") String webhookSecret
    ) {
        if (webhookSecret == null || webhookSecret.isBlank()) {
            throw new IllegalStateException("Stripe webhook secret (stripe.webhook.secret) must be configured");
        }
        this.processedStripeEventRepository = processedStripeEventRepository;
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.cartService = cartService;
        this.stripeGatewayService = stripeGatewayService;
        this.webhookSecret = webhookSecret;
    }

    @Override
    @Transactional
    public void handleStripeWebhook(String payload, String sigHeader) {
        Event event;
        try {
            event = stripeGatewayService.constructWebhookEvent(payload, sigHeader, webhookSecret);
        } catch (SignatureVerificationException e) {
            throw new BadRequestException("Invalid Stripe webhook signature");
        }

        if (processedStripeEventRepository.existsByEventId(event.getId())) {
            return;
        }

        EventDataObjectDeserializer dataObjectDeserializer = event.getDataObjectDeserializer();
        Optional<StripeObject> stripeObjectOpt = dataObjectDeserializer.getObject();

        if (stripeObjectOpt.isEmpty()) {
            throw new BadRequestException("Failed to deserialize Stripe event data object");
        }

        StripeObject stripeObject = stripeObjectOpt.get();

        switch (event.getType()) {
            case "checkout.session.completed" -> handleCheckoutSessionCompleted((Session) stripeObject);
            case "checkout.session.expired" -> handleCheckoutSessionExpired((Session) stripeObject);
            default -> {}
        }

        ProcessedStripeEvent processedEvent = ProcessedStripeEvent.builder()
            .eventId(event.getId())
            .eventType(event.getType())
            .build();
        processedStripeEventRepository.save(processedEvent);
    }

    private void handleCheckoutSessionCompleted(Session session) {
        String sessionId = session.getId();
        Order order = findOrderForSession(session);
        if (order == null) {
            return;
        }

        if (order.getPaymentStatus() == PaymentStatus.PAID) {
            return;
        }

        order.setPaymentStatus(PaymentStatus.PAID);
        order.setOrderStatus(OrderStatus.PROCESSING);
        if (session.getPaymentIntent() != null) {
            order.setStripePaymentIntentId(session.getPaymentIntent());
        }
        orderRepository.save(order);

        cartService.clearCart(order.getUser().getEmail());
    }

    private void handleCheckoutSessionExpired(Session session) {
        Order order = findOrderForSession(session);
        if (order == null) {
            return;
        }

        if (order.getPaymentStatus() == PaymentStatus.PAID) {
            return;
        }

        order.setOrderStatus(OrderStatus.EXPIRED);
        order.setPaymentStatus(PaymentStatus.FAILED);
        orderRepository.save(order);

        for (OrderItem item : order.getItems()) {
            if (item.getProduct() != null) {
                productRepository.findByIdForUpdate(item.getProduct().getId()).ifPresent(product -> {
                    product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
                    productRepository.save(product);
                });
            }
        }
    }

    private Order findOrderForSession(Session session) {
        if (session.getId() != null) {
            Optional<Order> orderOpt = orderRepository.findByStripeSessionId(session.getId());
            if (orderOpt.isPresent()) {
                return orderOpt.get();
            }
        }

        if (session.getMetadata() != null && session.getMetadata().containsKey("orderNumber")) {
            String orderNumber = session.getMetadata().get("orderNumber");
            return orderRepository.findByOrderNumber(orderNumber).orElse(null);
        }

        return null;
    }
}
