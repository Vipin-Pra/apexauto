package com.autoparts.payment.service;

import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderItem;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Periodically expires abandoned unpaid checkout orders and releases reserved inventory
 * to prevent inventory exhaustion Denial-of-Service attacks.
 */
@Component
public class OrderExpirationScheduler {

    private static final Logger log = LoggerFactory.getLogger(OrderExpirationScheduler.class);
    private static final int EXPIRATION_MINUTES = 35;

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderExpirationScheduler(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    @Scheduled(fixedDelay = 300_000)
    @Transactional
    public void releaseAbandonedOrders() {
        LocalDateTime cutoff = LocalDateTime.now().minusMinutes(EXPIRATION_MINUTES);
        List<Order> abandonedOrders = orderRepository.findByOrderStatusAndPaymentStatusAndCreatedAtBefore(
            OrderStatus.PENDING,
            PaymentStatus.UNPAID,
            cutoff
        );

        for (Order order : abandonedOrders) {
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
            log.info("Expired abandoned order {} and restored reserved stock", order.getOrderNumber());
        }
    }
}
