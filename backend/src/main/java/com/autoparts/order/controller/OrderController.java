package com.autoparts.order.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.service.OrderService;
import com.autoparts.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/orders")
@Tag(name = "Customer Orders", description = "Order retrieval and history endpoints for authenticated customers")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping
    @Operation(summary = "Get current customer's order history with pagination")
    public ResponseEntity<ApiResponseDTO<PagedResponseDTO<OrderResponseDTO>>> getOrders(
        @AuthenticationPrincipal UserDetails userDetails,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "createdAt") String sortBy,
        @RequestParam(defaultValue = "desc") String sortDirection
    ) {
        Pageable pageable = PaginationUtils.createPageable(
            page, size, sortBy, sortDirection, PaginationUtils.ORDER_SORT_FIELDS, "createdAt"
        );
        PagedResponseDTO<OrderResponseDTO> orders = orderService.getCustomerOrders(userDetails.getUsername(), pageable);
        return ResponseEntity.ok(ApiResponseDTO.ok(orders));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get specific customer order details by order ID")
    public ResponseEntity<ApiResponseDTO<OrderResponseDTO>> getOrderById(
        @AuthenticationPrincipal UserDetails userDetails,
        @PathVariable Long id
    ) {
        OrderResponseDTO order = orderService.getCustomerOrderById(userDetails.getUsername(), id);
        return ResponseEntity.ok(ApiResponseDTO.ok(order));
    }
}
