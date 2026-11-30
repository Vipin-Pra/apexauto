package com.autoparts.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VehicleVariantDTO {

    private Long id;
    private Integer year;
    private String make;
    private String model;
    private String submodel;
    private String engine;
}
