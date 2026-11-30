package com.autoparts.admin.controller;

import com.autoparts.admin.dto.AdminProductRequestDTO;
import com.autoparts.admin.dto.UpdateStockRequestDTO;
import com.autoparts.admin.service.AdminService;
import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.util.PaginationUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/products")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Products", description = "Product catalog and inventory administration endpoints")
public class AdminProductController {

    private final AdminService adminService;

    public AdminProductController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping
    @Operation(summary = "Create a new automotive product")
    public ResponseEntity<ApiResponseDTO<ProductResponseDTO>> createProduct(
        @Valid @RequestBody AdminProductRequestDTO dto
    ) {
        ProductResponseDTO product = adminService.createProduct(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(ApiResponseDTO.ok("Product created successfully", product));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing automotive product")
    public ResponseEntity<ApiResponseDTO<ProductResponseDTO>> updateProduct(
        @PathVariable Long id,
        @Valid @RequestBody AdminProductRequestDTO dto
    ) {
        ProductResponseDTO product = adminService.updateProduct(id, dto);
        return ResponseEntity.ok(ApiResponseDTO.ok("Product updated successfully", product));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Soft deactivates an automotive product")
    public ResponseEntity<ApiResponseDTO<ProductResponseDTO>> deleteProduct(
        @PathVariable Long id
    ) {
        ProductResponseDTO product = adminService.deleteProduct(id);
        return ResponseEntity.ok(ApiResponseDTO.ok("Product deactivated successfully", product));
    }

    @GetMapping
    @Operation(summary = "Get paginated list of all products for admin review")
    public ResponseEntity<ApiResponseDTO<PagedResponseDTO<ProductResponseDTO>>> getAllProducts(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(defaultValue = "id") String sortBy,
        @RequestParam(defaultValue = "desc") String sortDirection
    ) {
        Pageable pageable = PaginationUtils.createPageable(
            page, size, sortBy, sortDirection, PaginationUtils.PRODUCT_SORT_FIELDS, "id"
        );
        PagedResponseDTO<ProductResponseDTO> products = adminService.getAllProducts(pageable);
        return ResponseEntity.ok(ApiResponseDTO.ok(products));
    }

    @PatchMapping("/{id}/stock")
    @Operation(summary = "Directly update product inventory stock quantity")
    public ResponseEntity<ApiResponseDTO<ProductResponseDTO>> updateStock(
        @PathVariable Long id,
        @Valid @RequestBody UpdateStockRequestDTO dto
    ) {
        ProductResponseDTO product = adminService.updateProductStock(id, dto.getStockQuantity());
        return ResponseEntity.ok(ApiResponseDTO.ok("Stock updated successfully", product));
    }
}
