package com.autoparts.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FitmentResponseDTO {

    private Long id;
    private Long productId;
    private String productSku;
    private String productName;
    private Long vehicleId;
    private String vehicleSummary;
    private LocalDateTime createdAt;
}
