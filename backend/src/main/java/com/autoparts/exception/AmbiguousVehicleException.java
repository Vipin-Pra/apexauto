package com.autoparts.exception;

import com.autoparts.dto.response.VehicleVariantDTO;
import lombok.Getter;

import java.util.List;

@Getter
public class AmbiguousVehicleException extends RuntimeException {

    private final List<VehicleVariantDTO> availableVariants;

    public AmbiguousVehicleException(String message, List<VehicleVariantDTO> availableVariants) {
        super(message);
        this.availableVariants = availableVariants;
    }
}
