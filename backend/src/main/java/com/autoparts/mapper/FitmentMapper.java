package com.autoparts.mapper;

import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class FitmentMapper {

    public FitmentResponseDTO toDto(Fitment fitment) {
        if (fitment == null) {
            return null;
        }
        Product product = fitment.getProduct();
        Vehicle vehicle = fitment.getVehicle();

        String vehicleSummary = "";
        if (vehicle != null) {
            StringBuilder sb = new StringBuilder();
            sb.append(vehicle.getYear()).append(" ").append(vehicle.getMake()).append(" ").append(vehicle.getModel());
            if (vehicle.getSubmodel() != null && !vehicle.getSubmodel().isBlank()) {
                sb.append(" ").append(vehicle.getSubmodel());
            }
            if (vehicle.getEngine() != null && !vehicle.getEngine().isBlank()) {
                sb.append(" ").append(vehicle.getEngine());
            }
            vehicleSummary = sb.toString();
        }

        return FitmentResponseDTO.builder()
            .id(fitment.getId())
            .productId(product != null ? product.getId() : null)
            .productSku(product != null ? product.getSku() : null)
            .productName(product != null ? product.getName() : null)
            .vehicleId(vehicle != null ? vehicle.getId() : null)
            .vehicleSummary(vehicleSummary)
            .createdAt(fitment.getCreatedAt())
            .build();
    }
}
