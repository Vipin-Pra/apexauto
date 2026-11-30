package com.autoparts.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AmbiguousVehicleResponseDTO {

    private String message;
    private int matchCount;
    private List<VehicleVariantDTO> availableVariants;
}
