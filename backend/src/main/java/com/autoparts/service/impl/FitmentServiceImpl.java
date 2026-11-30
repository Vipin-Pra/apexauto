package com.autoparts.service.impl;

import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.entity.Fitment;
import com.autoparts.mapper.FitmentMapper;
import com.autoparts.repository.FitmentRepository;
import com.autoparts.service.FitmentService;
import com.autoparts.service.ProductService;
import com.autoparts.service.VehicleService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class FitmentServiceImpl implements FitmentService {

    private final FitmentRepository fitmentRepository;
    private final ProductService productService;
    private final VehicleService vehicleService;
    private final FitmentMapper fitmentMapper;

    public FitmentServiceImpl(
        FitmentRepository fitmentRepository,
        ProductService productService,
        VehicleService vehicleService,
        FitmentMapper fitmentMapper
    ) {
        this.fitmentRepository = fitmentRepository;
        this.productService = productService;
        this.vehicleService = vehicleService;
        this.fitmentMapper = fitmentMapper;
    }

    @Override
    public List<FitmentResponseDTO> getFitmentsByProductId(Long productId) {
        productService.getProductEntityById(productId);
        List<Fitment> fitments = fitmentRepository.findByProductId(productId);
        return fitments.stream()
            .map(fitmentMapper::toDto)
            .toList();
    }

    @Override
    public List<FitmentResponseDTO> getFitmentsByVehicleId(Long vehicleId) {
        vehicleService.getVehicleEntityById(vehicleId);
        List<Fitment> fitments = fitmentRepository.findByVehicleId(vehicleId);
        return fitments.stream()
            .map(fitmentMapper::toDto)
            .toList();
    }

    @Override
    public boolean checkCompatibility(Long productId, Long vehicleId) {
        return fitmentRepository.existsByProductIdAndVehicleId(productId, vehicleId);
    }
}
