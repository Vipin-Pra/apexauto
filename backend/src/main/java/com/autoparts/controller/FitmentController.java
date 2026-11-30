package com.autoparts.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.service.FitmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/fitments")
@Tag(name = "Fitments", description = "Read-only product-vehicle fitment compatibility APIs")
public class FitmentController {

    private final FitmentService fitmentService;

    public FitmentController(FitmentService fitmentService) {
        this.fitmentService = fitmentService;
    }

    @GetMapping("/product/{productId}")
    @Operation(summary = "Get all vehicles compatible with a specific product")
    public ResponseEntity<ApiResponseDTO<List<FitmentResponseDTO>>> getFitmentsByProduct(
        @PathVariable Long productId
    ) {
        List<FitmentResponseDTO> fitments = fitmentService.getFitmentsByProductId(productId);
        return ResponseEntity.ok(ApiResponseDTO.ok(fitments));
    }

    @GetMapping("/vehicle/{vehicleId}")
    @Operation(summary = "Get all product fitments for a specific vehicle")
    public ResponseEntity<ApiResponseDTO<List<FitmentResponseDTO>>> getFitmentsByVehicle(
        @PathVariable Long vehicleId
    ) {
        List<FitmentResponseDTO> fitments = fitmentService.getFitmentsByVehicleId(vehicleId);
        return ResponseEntity.ok(ApiResponseDTO.ok(fitments));
    }

    @GetMapping("/check")
    @Operation(summary = "Check whether a specific product fits a specific vehicle")
    public ResponseEntity<ApiResponseDTO<Map<String, Object>>> checkCompatibility(
        @RequestParam Long productId,
        @RequestParam Long vehicleId
    ) {
        boolean compatible = fitmentService.checkCompatibility(productId, vehicleId);
        return ResponseEntity.ok(ApiResponseDTO.ok(Map.of(
            "productId", productId,
            "vehicleId", vehicleId,
            "compatible", compatible
        )));
    }
}
