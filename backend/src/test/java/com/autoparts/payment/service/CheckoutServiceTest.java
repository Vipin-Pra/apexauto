package com.autoparts.payment.service;

import com.autoparts.cart.entity.Cart;
import com.autoparts.cart.entity.CartItem;
import com.autoparts.cart.repository.CartRepository;
import com.autoparts.entity.Product;
import com.autoparts.exception.BadRequestException;
import com.autoparts.order.dto.CreateCheckoutRequestDTO;
import com.autoparts.order.dto.ShippingAddressDTO;
import com.autoparts.order.entity.Order;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.payment.dto.CheckoutSessionResponseDTO;
import com.autoparts.payment.service.impl.CheckoutServiceImpl;
import com.autoparts.repository.ProductRepository;
import com.autoparts.user.entity.User;
import com.autoparts.user.service.UserService;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CheckoutServiceTest {

    @Mock
    private CartRepository cartRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private UserService userService;

    @Mock
    private StripeGatewayService stripeGatewayService;

    private CheckoutService checkoutService;

    private User user;
    private Cart cart;
    private Product product;
    private CreateCheckoutRequestDTO checkoutRequest;

    @BeforeEach
    void setUp() {
        checkoutService = new CheckoutServiceImpl(
            cartRepository,
            productRepository,
            orderRepository,
            userService,
            stripeGatewayService,
            "http://localhost:5173"
        );

        user = User.builder().id(1L).email("buyer@example.com").build();
        product = Product.builder()
            .id(10L)
            .name("Spark Plug")
            .sku("SPK-10")
            .price(new BigDecimal("15.00"))
            .stockQuantity(10)
            .active(true)
            .build();

        CartItem cartItem = CartItem.builder().id(100L).product(product).quantity(2).build();
        cart = Cart.builder().id(20L).user(user).items(new ArrayList<>(List.of(cartItem))).build();

        ShippingAddressDTO address = ShippingAddressDTO.builder()
            .fullName("Buyer Name")
            .phone("1234567890")
            .streetAddress("123 Main St")
            .city("Motor City")
            .state("MI")
            .postalCode("48201")
            .country("USA")
            .build();

        checkoutRequest = CreateCheckoutRequestDTO.builder()
            .shippingAddress(address)
            .build();
    }

    @Test
    void testCreateCheckoutSessionSuccess() throws StripeException {
        when(userService.getUserEntityByEmail("buyer@example.com")).thenReturn(user);
        when(cartRepository.findByUserEmailWithItems("buyer@example.com")).thenReturn(Optional.of(cart));
        when(productRepository.findByIdForUpdate(10L)).thenReturn(Optional.of(product));
        when(orderRepository.save(any(Order.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Session mockSession = new Session();
        mockSession.setId("cs_test_session_abc123");
        mockSession.setUrl("https://checkout.stripe.com/pay/cs_test_session_abc123");

        when(stripeGatewayService.createCheckoutSession(any(Order.class), anyString(), anyString(), anyString()))
            .thenReturn(mockSession);

        CheckoutSessionResponseDTO response = checkoutService.createCheckoutSession("buyer@example.com", checkoutRequest);

        assertThat(response.getStripeSessionId()).isEqualTo("cs_test_session_abc123");
        assertThat(response.getCheckoutUrl()).contains("checkout.stripe.com");
        assertThat(product.getStockQuantity()).isEqualTo(8);
    }

    @Test
    void testCreateCheckoutSessionEmptyCartThrowsBadRequest() {
        cart.getItems().clear();
        when(userService.getUserEntityByEmail("buyer@example.com")).thenReturn(user);
        when(cartRepository.findByUserEmailWithItems("buyer@example.com")).thenReturn(Optional.of(cart));

        assertThrows(BadRequestException.class, () ->
            checkoutService.createCheckoutSession("buyer@example.com", checkoutRequest));
    }

    @Test
    void testCreateCheckoutSessionInsufficientStockThrowsBadRequest() {
        product.setStockQuantity(1);
        when(userService.getUserEntityByEmail("buyer@example.com")).thenReturn(user);
        when(cartRepository.findByUserEmailWithItems("buyer@example.com")).thenReturn(Optional.of(cart));
        when(productRepository.findByIdForUpdate(10L)).thenReturn(Optional.of(product));

        assertThrows(BadRequestException.class, () ->
            checkoutService.createCheckoutSession("buyer@example.com", checkoutRequest));
    }
}
