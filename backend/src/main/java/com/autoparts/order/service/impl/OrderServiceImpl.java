package com.autoparts.order.service.impl;

import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.order.dto.OrderItemResponseDTO;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderItem;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.order.service.OrderService;
import com.autoparts.user.entity.User;
import com.autoparts.user.service.UserService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final UserService userService;

    public OrderServiceImpl(OrderRepository orderRepository, UserService userService) {
        this.orderRepository = orderRepository;
        this.userService = userService;
    }

    @Override
    public PagedResponseDTO<OrderResponseDTO> getCustomerOrders(String email, Pageable pageable) {
        User user = userService.getUserEntityByEmail(email);
        Page<Order> orderPage = orderRepository.findByUserId(user.getId(), pageable);

        List<OrderResponseDTO> dtos = orderPage.getContent().stream()
            .map(this::toOrderResponseDto)
            .toList();

        return PagedResponseDTO.<OrderResponseDTO>builder()
            .content(dtos)
            .pageNumber(orderPage.getNumber())
            .pageSize(orderPage.getSize())
            .totalElements(orderPage.getTotalElements())
            .totalPages(orderPage.getTotalPages())
            .isLast(orderPage.isLast())
            .build();
    }

    @Override
    public OrderResponseDTO getCustomerOrderById(String email, Long orderId) {
        User user = userService.getUserEntityByEmail(email);
        Order order = orderRepository.findByIdAndUserId(orderId, user.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Order not found or does not belong to your account"));
        return toOrderResponseDto(order);
    }

    @Override
    public Order getOrderEntityById(Long id) {
        return orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + id));
    }

    @Override
    public OrderResponseDTO toOrderResponseDto(Order order) {
        List<OrderItemResponseDTO> itemDtos = order.getItems().stream()
            .map(this::toOrderItemResponseDto)
            .toList();

        return OrderResponseDTO.builder()
            .id(order.getId())
            .orderNumber(order.getOrderNumber())
            .totalAmount(order.getTotalAmount())
            .orderStatus(order.getOrderStatus())
            .paymentStatus(order.getPaymentStatus())
            .shippingAddress(order.getShippingAddress())
            .billingAddress(order.getBillingAddress())
            .createdAt(order.getCreatedAt())
            .items(itemDtos)
            .build();
    }

    private OrderItemResponseDTO toOrderItemResponseDto(OrderItem item) {
        return OrderItemResponseDTO.builder()
            .id(item.getId())
            .productId(item.getProduct() != null ? item.getProduct().getId() : null)
            .productName(item.getProductName())
            .sku(item.getSku())
            .unitPrice(item.getUnitPrice())
            .quantity(item.getQuantity())
            .lineTotal(item.getLineTotal())
            .build();
    }
}
