package com.autoparts.mapper;

import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.dto.response.VehicleVariantDTO;
import com.autoparts.entity.Vehicle;
import org.springframework.stereotype.Component;

@Component
public class VehicleMapper {

    public VehicleDTO toDto(Vehicle vehicle) {
        if (vehicle == null) {
            return null;
        }
        return VehicleDTO.builder()
            .id(vehicle.getId())
            .year(vehicle.getYear())
            .make(vehicle.getMake())
            .model(vehicle.getModel())
            .submodel(vehicle.getSubmodel())
            .engine(vehicle.getEngine())
            .build();
    }

    public VehicleVariantDTO toVariantDto(Vehicle vehicle) {
        if (vehicle == null) {
            return null;
        }
        return VehicleVariantDTO.builder()
            .id(vehicle.getId())
            .year(vehicle.getYear())
            .make(vehicle.getMake())
            .model(vehicle.getModel())
            .submodel(vehicle.getSubmodel())
            .engine(vehicle.getEngine())
            .build();
    }
}
