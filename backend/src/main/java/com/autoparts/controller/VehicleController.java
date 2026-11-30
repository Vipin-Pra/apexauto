package com.autoparts.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.dto.response.VehicleVariantDTO;
import com.autoparts.service.VehicleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/vehicles")
@Validated
@Tag(name = "Vehicles", description = "Year-Make-Model vehicle lookup and resolution APIs")
public class VehicleController {

    private final VehicleService vehicleService;

    public VehicleController(VehicleService vehicleService) {
        this.vehicleService = vehicleService;
    }

    @GetMapping("/years")
    @Operation(summary = "Get available vehicle years")
    public ResponseEntity<ApiResponseDTO<List<Integer>>> getAvailableYears() {
        List<Integer> years = vehicleService.getAvailableYears();
        return ResponseEntity.ok(ApiResponseDTO.ok(years));
    }

    @GetMapping("/makes")
    @Operation(summary = "Get available vehicle makes for a selected year")
    public ResponseEntity<ApiResponseDTO<List<String>>> getMakesByYear(
        @RequestParam @NotNull(message = "Year is mandatory") Integer year
    ) {
        List<String> makes = vehicleService.getMakesByYear(year);
        return ResponseEntity.ok(ApiResponseDTO.ok(makes));
    }

    @GetMapping("/models")
    @Operation(summary = "Get available vehicle models for a selected year and make")
    public ResponseEntity<ApiResponseDTO<List<String>>> getModelsByYearAndMake(
        @RequestParam @NotNull(message = "Year is mandatory") Integer year,
        @RequestParam @NotBlank(message = "Make is mandatory") String make
    ) {
        List<String> models = vehicleService.getModelsByYearAndMake(year, make);
        return ResponseEntity.ok(ApiResponseDTO.ok(models));
    }

    @GetMapping("/variants")
    @Operation(summary = "Get available submodel and engine variants for a year, make, and model")
    public ResponseEntity<ApiResponseDTO<List<VehicleVariantDTO>>> getVariants(
        @RequestParam @NotNull(message = "Year is mandatory") Integer year,
        @RequestParam @NotBlank(message = "Make is mandatory") String make,
        @RequestParam @NotBlank(message = "Model is mandatory") String model
    ) {
        List<VehicleVariantDTO> variants = vehicleService.getVariants(year, make, model);
        return ResponseEntity.ok(ApiResponseDTO.ok(variants));
    }

    @GetMapping("/resolve")
    @Operation(summary = "Resolve exact vehicle variant ID from YMM specifications")
    public ResponseEntity<ApiResponseDTO<VehicleDTO>> resolveVehicle(
        @RequestParam @NotNull(message = "Year is mandatory") Integer year,
        @RequestParam @NotBlank(message = "Make is mandatory") String make,
        @RequestParam @NotBlank(message = "Model is mandatory") String model,
        @RequestParam(required = false) String submodel,
        @RequestParam(required = false) String engine
    ) {
        VehicleDTO vehicle = vehicleService.resolveVehicle(year, make, model, submodel, engine);
        return ResponseEntity.ok(ApiResponseDTO.ok("Vehicle successfully resolved", vehicle));
    }
}
