package com.autoparts.admin.controller;

import com.autoparts.admin.dto.DashboardStatisticsDTO;
import com.autoparts.admin.service.AdminService;
import com.autoparts.dto.response.ApiResponseDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Dashboard", description = "Overview revenue, order statistics, and inventory metrics")
public class AdminDashboardController {

    private final AdminService adminService;

    public AdminDashboardController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping
    @Operation(summary = "Get administrative business metrics, order counts, and revenue")
    public ResponseEntity<ApiResponseDTO<DashboardStatisticsDTO>> getDashboardStatistics() {
        DashboardStatisticsDTO stats = adminService.getDashboardStatistics();
        return ResponseEntity.ok(ApiResponseDTO.ok(stats));
    }
}
