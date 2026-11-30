package com.autoparts.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.dto.response.ProductSummaryDTO;
import com.autoparts.service.ProductService;
import com.autoparts.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/products")
@Tag(name = "Products", description = "Product catalog and compatibility search APIs")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    @Operation(summary = "Search and filter product catalog with pagination")
    public ResponseEntity<ApiResponseDTO<PagedResponseDTO<ProductSummaryDTO>>> getProducts(
        @RequestParam(required = false) String query,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) Boolean activeOnly,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "id") String sortBy,
        @RequestParam(defaultValue = "asc") String sortDirection
    ) {
        Pageable pageable = PaginationUtils.createPageable(
            page, size, sortBy, sortDirection, PaginationUtils.PRODUCT_SORT_FIELDS, "id"
        );
        PagedResponseDTO<ProductSummaryDTO> products = productService.getAllProducts(query, category, activeOnly, pageable);
        return ResponseEntity.ok(ApiResponseDTO.ok(products));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get complete product details by ID")
    public ResponseEntity<ApiResponseDTO<ProductResponseDTO>> getProductById(@PathVariable Long id) {
        ProductResponseDTO product = productService.getProductById(id);
        return ResponseEntity.ok(ApiResponseDTO.ok(product));
    }

    @GetMapping("/fitment")
    @Operation(summary = "Get active products compatible with a vehicle (via vehicleId or cascading YMM parameters)")
    public ResponseEntity<ApiResponseDTO<PagedResponseDTO<ProductSummaryDTO>>> getProductsByFitment(
        @RequestParam(required = false) Long vehicleId,
        @RequestParam(required = false) Integer year,
        @RequestParam(required = false) String make,
        @RequestParam(required = false) String model,
        @RequestParam(required = false) String submodel,
        @RequestParam(required = false) String engine,
        @RequestParam(required = false) Boolean activeOnly,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "id") String sortBy,
        @RequestParam(defaultValue = "asc") String sortDirection
    ) {
        Pageable pageable = PaginationUtils.createPageable(
            page, size, sortBy, sortDirection, PaginationUtils.PRODUCT_SORT_FIELDS, "id"
        );

        PagedResponseDTO<ProductSummaryDTO> products;
        if (vehicleId != null) {
            products = productService.getProductsByVehicleId(vehicleId, activeOnly, pageable);
        } else {
            products = productService.getProductsByYmm(year, make, model, submodel, engine, activeOnly, pageable);
        }

        return ResponseEntity.ok(ApiResponseDTO.ok("Compatible products retrieved", products));
    }
}
