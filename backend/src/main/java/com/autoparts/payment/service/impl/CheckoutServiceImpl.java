package com.autoparts.payment.service.impl;

import com.autoparts.cart.entity.Cart;
import com.autoparts.cart.entity.CartItem;
import com.autoparts.cart.repository.CartRepository;
import com.autoparts.entity.Product;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.order.dto.CreateCheckoutRequestDTO;
import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderItem;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.payment.dto.CheckoutSessionResponseDTO;
import com.autoparts.payment.service.CheckoutService;
import com.autoparts.payment.service.StripeGatewayService;
import com.autoparts.repository.ProductRepository;
import com.autoparts.user.entity.User;
import com.autoparts.user.service.UserService;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class CheckoutServiceImpl implements CheckoutService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;
    private final UserService userService;
    private final StripeGatewayService stripeGatewayService;
    private final String frontendBaseUrl;

    public CheckoutServiceImpl(
        CartRepository cartRepository,
        ProductRepository productRepository,
        OrderRepository orderRepository,
        UserService userService,
        StripeGatewayService stripeGatewayService,
        @Value("${app.frontend.base-url:http://localhost:5173}") String frontendBaseUrl
    ) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
        this.userService = userService;
        this.stripeGatewayService = stripeGatewayService;
        this.frontendBaseUrl = frontendBaseUrl;
    }

    @Override
    @Transactional
    public CheckoutSessionResponseDTO createCheckoutSession(String email, CreateCheckoutRequestDTO request) {
        User user = userService.getUserEntityByEmail(email);

        Cart cart = cartRepository.findByUserEmailWithItems(email)
            .orElseThrow(() -> new BadRequestException("Active shopping cart not found for user"));

        if (cart.getItems() == null || cart.getItems().isEmpty()) {
            throw new BadRequestException("Cannot create checkout session with an empty cart");
        }

        String orderNumber = "ORD-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"))
            + "-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        BigDecimal calculatedTotal = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        Order order = Order.builder()
            .orderNumber(orderNumber)
            .user(user)
            .totalAmount(BigDecimal.ZERO)
            .shippingAddress(request.getShippingAddress().toFormattedString())
            .billingAddress(request.getBillingAddress() != null
                ? request.getBillingAddress().toFormattedString()
                : request.getShippingAddress().toFormattedString())
            .orderStatus(OrderStatus.PENDING)
            .paymentStatus(PaymentStatus.UNPAID)
            .items(new ArrayList<>())
            .build();

        for (CartItem cartItem : cart.getItems()) {
            Product lockedProduct = productRepository.findByIdForUpdate(cartItem.getProduct().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + cartItem.getProduct().getId()));

            if (!Boolean.TRUE.equals(lockedProduct.getActive())) {
                throw new BadRequestException("Product '" + lockedProduct.getName() + "' is currently inactive");
            }

            if (lockedProduct.getStockQuantity() < cartItem.getQuantity()) {
                throw new BadRequestException(
                    String.format("Insufficient inventory for '%s'. Available: %d, Requested: %d",
                        lockedProduct.getName(), lockedProduct.getStockQuantity(), cartItem.getQuantity())
                );
            }

            lockedProduct.setStockQuantity(lockedProduct.getStockQuantity() - cartItem.getQuantity());
            productRepository.save(lockedProduct);

            BigDecimal lineTotal = lockedProduct.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
            calculatedTotal = calculatedTotal.add(lineTotal);

            OrderItem orderItem = OrderItem.builder()
                .order(order)
                .product(lockedProduct)
                .productName(lockedProduct.getName())
                .sku(lockedProduct.getSku())
                .unitPrice(lockedProduct.getPrice())
                .quantity(cartItem.getQuantity())
                .lineTotal(lineTotal)
                .build();

            orderItems.add(orderItem);
        }

        order.setTotalAmount(calculatedTotal);
        order.setItems(orderItems);
        Order savedOrder = orderRepository.save(order);

        String successUrl = frontendBaseUrl + "/checkout/success";
        String cancelUrl = frontendBaseUrl + "/checkout/cancel";

        try {
            Session stripeSession = stripeGatewayService.createCheckoutSession(
                savedOrder,
                user.getEmail(),
                successUrl,
                cancelUrl
            );

            savedOrder.setStripeSessionId(stripeSession.getId());
            orderRepository.save(savedOrder);

            return CheckoutSessionResponseDTO.builder()
                .orderId(savedOrder.getId())
                .orderNumber(savedOrder.getOrderNumber())
                .stripeSessionId(stripeSession.getId())
                .checkoutUrl(stripeSession.getUrl())
                .build();
        } catch (StripeException e) {
            throw new BadRequestException("Failed to initialize Stripe checkout session: " + e.getMessage());
        }
    }
}
