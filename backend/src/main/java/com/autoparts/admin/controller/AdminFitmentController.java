package com.autoparts.admin.controller;

import com.autoparts.admin.service.AdminService;
import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.FitmentResponseDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/admin/products/{productId}/fitments")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Fitments", description = "Administrative mapping of products to vehicle compatibility")
public class AdminFitmentController {

    private final AdminService adminService;

    public AdminFitmentController(AdminService adminService) {
        this.adminService = adminService;
    }

    @PostMapping("/{vehicleId}")
    @Operation(summary = "Assign a vehicle compatibility record to a product")
    public ResponseEntity<ApiResponseDTO<FitmentResponseDTO>> assignFitment(
        @PathVariable Long productId,
        @PathVariable Long vehicleId
    ) {
        FitmentResponseDTO fitment = adminService.assignFitment(productId, vehicleId);
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(ApiResponseDTO.ok("Fitment assigned successfully", fitment));
    }

    @DeleteMapping("/{vehicleId}")
    @Operation(summary = "Remove a vehicle compatibility record from a product")
    public ResponseEntity<ApiResponseDTO<String>> removeFitment(
        @PathVariable Long productId,
        @PathVariable Long vehicleId
    ) {
        adminService.removeFitment(productId, vehicleId);
        return ResponseEntity.ok(ApiResponseDTO.ok("Fitment removed successfully", null));
    }

    @GetMapping
    @Operation(summary = "Get all vehicle fitments assigned to a product")
    public ResponseEntity<ApiResponseDTO<List<FitmentResponseDTO>>> getProductFitments(
        @PathVariable Long productId
    ) {
        List<FitmentResponseDTO> fitments = adminService.getProductFitments(productId);
        return ResponseEntity.ok(ApiResponseDTO.ok(fitments));
    }
}
