package com.autoparts.service;

import com.autoparts.dto.response.FitmentResponseDTO;

import java.util.List;

public interface FitmentService {

    List<FitmentResponseDTO> getFitmentsByProductId(Long productId);

    List<FitmentResponseDTO> getFitmentsByVehicleId(Long vehicleId);

    boolean checkCompatibility(Long productId, Long vehicleId);
}
