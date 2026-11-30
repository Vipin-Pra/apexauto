package com.autoparts.order.service;

import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.entity.Order;
import org.springframework.data.domain.Pageable;

public interface OrderService {

    PagedResponseDTO<OrderResponseDTO> getCustomerOrders(String email, Pageable pageable);

    OrderResponseDTO getCustomerOrderById(String email, Long orderId);

    Order getOrderEntityById(Long id);

    OrderResponseDTO toOrderResponseDto(Order order);
}
