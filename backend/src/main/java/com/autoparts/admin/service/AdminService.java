package com.autoparts.admin.service;

import com.autoparts.admin.dto.AdminOrderResponseDTO;
import com.autoparts.admin.dto.AdminProductRequestDTO;
import com.autoparts.admin.dto.DashboardStatisticsDTO;
import com.autoparts.admin.dto.UpdateOrderStatusDTO;
import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface AdminService {

    ProductResponseDTO createProduct(AdminProductRequestDTO dto);

    ProductResponseDTO updateProduct(Long id, AdminProductRequestDTO dto);

    ProductResponseDTO deleteProduct(Long id);

    ProductResponseDTO updateProductStock(Long id, Integer quantity);

    PagedResponseDTO<ProductResponseDTO> getAllProducts(Pageable pageable);

    FitmentResponseDTO assignFitment(Long productId, Long vehicleId);

    void removeFitment(Long productId, Long vehicleId);

    List<FitmentResponseDTO> getProductFitments(Long productId);

    PagedResponseDTO<AdminOrderResponseDTO> getOrders(OrderStatus orderStatus, PaymentStatus paymentStatus, Pageable pageable);

    OrderResponseDTO getOrderById(Long id);

    OrderResponseDTO updateOrderStatus(Long id, UpdateOrderStatusDTO dto);

    DashboardStatisticsDTO getDashboardStatistics();
}
