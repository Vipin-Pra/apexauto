package com.autoparts.service;

import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import com.autoparts.mapper.FitmentMapper;
import com.autoparts.repository.FitmentRepository;
import com.autoparts.service.impl.FitmentServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class FitmentServiceTest {

    @Mock
    private FitmentRepository fitmentRepository;

    @Mock
    private ProductService productService;

    @Mock
    private VehicleService vehicleService;

    private FitmentMapper fitmentMapper;
    private FitmentService fitmentService;

    @BeforeEach
    void setUp() {
        fitmentMapper = new FitmentMapper();
        fitmentService = new FitmentServiceImpl(fitmentRepository, productService, vehicleService, fitmentMapper);
    }

    @Test
    void testCheckCompatibility() {
        when(fitmentRepository.existsByProductIdAndVehicleId(1L, 2L)).thenReturn(true);
        when(fitmentRepository.existsByProductIdAndVehicleId(1L, 99L)).thenReturn(false);

        assertThat(fitmentService.checkCompatibility(1L, 2L)).isTrue();
        assertThat(fitmentService.checkCompatibility(1L, 99L)).isFalse();
    }

    @Test
    void testGetFitmentsByProductId() {
        Product p = Product.builder().id(1L).sku("PAD-1").name("Brake Pads").price(BigDecimal.ONE).stockQuantity(1).build();
        Vehicle v = Vehicle.builder().id(5L).year(2021).make("Ford").model("F-150").build();
        Fitment fitment = Fitment.builder().id(100L).product(p).vehicle(v).build();

        when(productService.getProductEntityById(1L)).thenReturn(p);
        when(fitmentRepository.findByProductId(1L)).thenReturn(List.of(fitment));

        List<FitmentResponseDTO> result = fitmentService.getFitmentsByProductId(1L);
        assertThat(result).hasSize(1);
        assertThat(result.get(0).getVehicleSummary()).contains("2021 Ford F-150");
    }
}
