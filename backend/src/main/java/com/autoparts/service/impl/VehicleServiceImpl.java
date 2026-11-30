package com.autoparts.service.impl;

import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.dto.response.VehicleVariantDTO;
import com.autoparts.entity.Vehicle;
import com.autoparts.exception.AmbiguousVehicleException;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.mapper.VehicleMapper;
import com.autoparts.repository.VehicleRepository;
import com.autoparts.service.VehicleService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class VehicleServiceImpl implements VehicleService {

    private final VehicleRepository vehicleRepository;
    private final VehicleMapper vehicleMapper;

    public VehicleServiceImpl(VehicleRepository vehicleRepository, VehicleMapper vehicleMapper) {
        this.vehicleRepository = vehicleRepository;
        this.vehicleMapper = vehicleMapper;
    }

    @Override
    public List<Integer> getAvailableYears() {
        return vehicleRepository.findDistinctYears();
    }

    @Override
    public List<String> getMakesByYear(Integer year) {
        if (year == null) {
            throw new BadRequestException("Year parameter is required");
        }
        return vehicleRepository.findDistinctMakesByYear(year);
    }

    @Override
    public List<String> getModelsByYearAndMake(Integer year, String make) {
        if (year == null || make == null || make.trim().isEmpty()) {
            throw new BadRequestException("Year and Make parameters are required");
        }
        return vehicleRepository.findDistinctModelsByYearAndMake(year, make.trim());
    }

    @Override
    public List<VehicleVariantDTO> getVariants(Integer year, String make, String model) {
        if (year == null || make == null || model == null || make.trim().isEmpty() || model.trim().isEmpty()) {
            throw new BadRequestException("Year, Make, and Model parameters are required");
        }
        List<Vehicle> vehicles = vehicleRepository.findVariants(year, make.trim(), model.trim());
        if (vehicles.isEmpty()) {
            throw new ResourceNotFoundException(
                String.format("No vehicles found for Year: %d, Make: %s, Model: %s", year, make, model)
            );
        }
        return vehicles.stream()
            .map(vehicleMapper::toVariantDto)
            .toList();
    }

    @Override
    public VehicleDTO resolveVehicle(Integer year, String make, String model, String submodel, String engine) {
        if (year == null || make == null || model == null || make.trim().isEmpty() || model.trim().isEmpty()) {
            throw new BadRequestException("Year, Make, and Model parameters are required to resolve a vehicle");
        }

        String normalizedSubmodel = (submodel != null && !submodel.trim().isEmpty()) ? submodel.trim() : null;
        String normalizedEngine = (engine != null && !engine.trim().isEmpty()) ? engine.trim() : null;

        List<Vehicle> matchedVehicles = vehicleRepository.resolveVehicleVariants(
            year,
            make.trim(),
            model.trim(),
            normalizedSubmodel,
            normalizedEngine
        );

        if (matchedVehicles.isEmpty()) {
            throw new ResourceNotFoundException(
                String.format(
                    "No vehicle variant found for Year: %d, Make: %s, Model: %s, Submodel: %s, Engine: %s",
                    year, make, model, submodel, engine
                )
            );
        }

        if (matchedVehicles.size() > 1) {
            List<VehicleVariantDTO> variants = matchedVehicles.stream()
                .map(vehicleMapper::toVariantDto)
                .toList();
            throw new AmbiguousVehicleException(
                "Multiple vehicle variants match the provided criteria. Please specify exact submodel and engine.",
                variants
            );
        }

        return vehicleMapper.toDto(matchedVehicles.get(0));
    }

    @Override
    public Vehicle getVehicleEntityById(Long id) {
        return vehicleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + id));
    }
}
