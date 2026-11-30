package com.autoparts.service.impl;

import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.dto.response.ProductSummaryDTO;
import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.entity.Product;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.mapper.ProductMapper;
import com.autoparts.repository.ProductRepository;
import com.autoparts.service.ProductService;
import com.autoparts.service.VehicleService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final VehicleService vehicleService;
    private final ProductMapper productMapper;

    public ProductServiceImpl(
        ProductRepository productRepository,
        VehicleService vehicleService,
        ProductMapper productMapper
    ) {
        this.productRepository = productRepository;
        this.vehicleService = vehicleService;
        this.productMapper = productMapper;
    }

    @Override
    public PagedResponseDTO<ProductSummaryDTO> getAllProducts(
        String query,
        String category,
        Boolean activeOnly,
        Pageable pageable
    ) {
        Page<Product> productPage = productRepository.searchProducts(query, category, activeOnly, pageable);
        return toPagedSummaryResponse(productPage);
    }

    @Override
    public ProductResponseDTO getProductById(Long id) {
        Product product = getProductEntityById(id);
        return productMapper.toResponseDto(product);
    }

    @Override
    public PagedResponseDTO<ProductSummaryDTO> getProductsByVehicleId(
        Long vehicleId,
        Boolean activeOnly,
        Pageable pageable
    ) {
        vehicleService.getVehicleEntityById(vehicleId);
        Page<Product> productPage = productRepository.findProductsByVehicleId(vehicleId, activeOnly, pageable);
        return toPagedSummaryResponse(productPage);
    }

    @Override
    public PagedResponseDTO<ProductSummaryDTO> getProductsByYmm(
        Integer year,
        String make,
        String model,
        String submodel,
        String engine,
        Boolean activeOnly,
        Pageable pageable
    ) {
        VehicleDTO resolvedVehicle = vehicleService.resolveVehicle(year, make, model, submodel, engine);
        return getProductsByVehicleId(resolvedVehicle.getId(), activeOnly, pageable);
    }

    @Override
    public Product getProductEntityById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));
    }

    private PagedResponseDTO<ProductSummaryDTO> toPagedSummaryResponse(Page<Product> productPage) {
        List<ProductSummaryDTO> content = productPage.getContent().stream()
            .map(productMapper::toSummaryDto)
            .toList();

        return PagedResponseDTO.<ProductSummaryDTO>builder()
            .content(content)
            .pageNumber(productPage.getNumber())
            .pageSize(productPage.getSize())
            .totalElements(productPage.getTotalElements())
            .totalPages(productPage.getTotalPages())
            .isLast(productPage.isLast())
            .build();
    }
}
