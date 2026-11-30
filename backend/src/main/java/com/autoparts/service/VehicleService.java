package com.autoparts.service;

import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.dto.response.VehicleVariantDTO;
import com.autoparts.entity.Vehicle;

import java.util.List;

public interface VehicleService {

    List<Integer> getAvailableYears();

    List<String> getMakesByYear(Integer year);

    List<String> getModelsByYearAndMake(Integer year, String make);

    List<VehicleVariantDTO> getVariants(Integer year, String make, String model);

    VehicleDTO resolveVehicle(Integer year, String make, String model, String submodel, String engine);

    Vehicle getVehicleEntityById(Long id);
}
