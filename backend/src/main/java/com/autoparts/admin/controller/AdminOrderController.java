package com.autoparts.admin.controller;

import com.autoparts.admin.dto.AdminOrderResponseDTO;
import com.autoparts.admin.dto.UpdateOrderStatusDTO;
import com.autoparts.admin.service.AdminService;
import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import com.autoparts.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/orders")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Orders", description = "Administrative customer order fulfillment and status endpoints")
public class AdminOrderController {

    private final AdminService adminService;

    public AdminOrderController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping
    @Operation(summary = "Get all customer orders with status filters and pagination")
    public ResponseEntity<ApiResponseDTO<PagedResponseDTO<AdminOrderResponseDTO>>> getOrders(
        @RequestParam(required = false) OrderStatus orderStatus,
        @RequestParam(required = false) PaymentStatus paymentStatus,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "createdAt") String sortBy,
        @RequestParam(defaultValue = "desc") String sortDirection
    ) {
        Pageable pageable = PaginationUtils.createPageable(
            page, size, sortBy, sortDirection, PaginationUtils.ORDER_SORT_FIELDS, "createdAt"
        );
        PagedResponseDTO<AdminOrderResponseDTO> orders = adminService.getOrders(orderStatus, paymentStatus, pageable);
        return ResponseEntity.ok(ApiResponseDTO.ok(orders));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get complete customer order details for administrative review")
    public ResponseEntity<ApiResponseDTO<OrderResponseDTO>> getOrderById(
        @PathVariable Long id
    ) {
        OrderResponseDTO order = adminService.getOrderById(id);
        return ResponseEntity.ok(ApiResponseDTO.ok(order));
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update order fulfillment status (PROCESSING, SHIPPED, DELIVERED)")
    public ResponseEntity<ApiResponseDTO<OrderResponseDTO>> updateStatus(
        @PathVariable Long id,
        @Valid @RequestBody UpdateOrderStatusDTO dto
    ) {
        OrderResponseDTO order = adminService.updateOrderStatus(id, dto);
        return ResponseEntity.ok(ApiResponseDTO.ok("Order status updated successfully", order));
    }
}
