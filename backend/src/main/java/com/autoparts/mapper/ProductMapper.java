package com.autoparts.mapper;

import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.dto.response.ProductSummaryDTO;
import com.autoparts.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductResponseDTO toResponseDto(Product product) {
        if (product == null) {
            return null;
        }
        return ProductResponseDTO.builder()
            .id(product.getId())
            .sku(product.getSku())
            .name(product.getName())
            .description(product.getDescription())
            .price(product.getPrice())
            .stockQuantity(product.getStockQuantity())
            .oemPartNumber(product.getOemPartNumber())
            .category(product.getCategory())
            .brand(product.getBrand())
            .imageUrl(product.getImageUrl())
            .active(product.getActive())
            .createdAt(product.getCreatedAt())
            .updatedAt(product.getUpdatedAt())
            .build();
    }

    public ProductSummaryDTO toSummaryDto(Product product) {
        if (product == null) {
            return null;
        }
        return ProductSummaryDTO.builder()
            .id(product.getId())
            .sku(product.getSku())
            .name(product.getName())
            .price(product.getPrice())
            .stockQuantity(product.getStockQuantity())
            .oemPartNumber(product.getOemPartNumber())
            .category(product.getCategory())
            .brand(product.getBrand())
            .imageUrl(product.getImageUrl())
            .active(product.getActive())
            .build();
    }
}
