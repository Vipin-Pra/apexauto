package com.autoparts.service;

import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.dto.response.ProductSummaryDTO;
import com.autoparts.entity.Product;
import org.springframework.data.domain.Pageable;

public interface ProductService {

    PagedResponseDTO<ProductSummaryDTO> getAllProducts(
        String query,
        String category,
        Boolean activeOnly,
        Pageable pageable
    );

    ProductResponseDTO getProductById(Long id);

    PagedResponseDTO<ProductSummaryDTO> getProductsByVehicleId(
        Long vehicleId,
        Boolean activeOnly,
        Pageable pageable
    );

    PagedResponseDTO<ProductSummaryDTO> getProductsByYmm(
        Integer year,
        String make,
        String model,
        String submodel,
        String engine,
        Boolean activeOnly,
        Pageable pageable
    );

    Product getProductEntityById(Long id);
}
