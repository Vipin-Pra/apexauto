package com.autoparts.service;

import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.dto.response.VehicleVariantDTO;
import com.autoparts.entity.Vehicle;
import com.autoparts.exception.AmbiguousVehicleException;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.mapper.VehicleMapper;
import com.autoparts.repository.VehicleRepository;
import com.autoparts.service.impl.VehicleServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class VehicleServiceTest {

    @Mock
    private VehicleRepository vehicleRepository;

    private VehicleMapper vehicleMapper;
    private VehicleService vehicleService;

    @BeforeEach
    void setUp() {
        vehicleMapper = new VehicleMapper();
        vehicleService = new VehicleServiceImpl(vehicleRepository, vehicleMapper);
    }

    @Test
    void testGetAvailableYears() {
        when(vehicleRepository.findDistinctYears()).thenReturn(List.of(2022, 2021, 2020));
        List<Integer> years = vehicleService.getAvailableYears();
        assertThat(years).containsExactly(2022, 2021, 2020);
    }

    @Test
    void testGetMakesByYear() {
        when(vehicleRepository.findDistinctMakesByYear(2020)).thenReturn(List.of("Ford", "Honda"));
        List<String> makes = vehicleService.getMakesByYear(2020);
        assertThat(makes).containsExactly("Ford", "Honda");
    }

    @Test
    void testGetMakesByYearThrowsBadRequestWhenNull() {
        assertThrows(BadRequestException.class, () -> vehicleService.getMakesByYear(null));
    }

    @Test
    void testGetVariantsThrowsNotFoundWhenEmpty() {
        when(vehicleRepository.findVariants(2020, "Honda", "Civic")).thenReturn(Collections.emptyList());
        assertThrows(ResourceNotFoundException.class, () -> vehicleService.getVariants(2020, "Honda", "Civic"));
    }

    @Test
    void testResolveVehicleExactSuccess() {
        Vehicle vehicle = Vehicle.builder()
            .id(1L)
            .year(2020)
            .make("Honda")
            .model("Civic")
            .submodel("EX")
            .engine("2.0L")
            .build();

        when(vehicleRepository.resolveVehicleVariants(2020, "Honda", "Civic", "EX", "2.0L"))
            .thenReturn(List.of(vehicle));

        VehicleDTO result = vehicleService.resolveVehicle(2020, "Honda", "Civic", "EX", "2.0L");
        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getModel()).isEqualTo("Civic");
    }

    @Test
    void testResolveVehicleAmbiguousThrowsException() {
        Vehicle variant1 = Vehicle.builder().id(1L).year(2020).make("Honda").model("Civic").submodel("LX").build();
        Vehicle variant2 = Vehicle.builder().id(2L).year(2020).make("Honda").model("Civic").submodel("EX").build();

        when(vehicleRepository.resolveVehicleVariants(2020, "Honda", "Civic", null, null))
            .thenReturn(List.of(variant1, variant2));

        AmbiguousVehicleException exception = assertThrows(
            AmbiguousVehicleException.class,
            () -> vehicleService.resolveVehicle(2020, "Honda", "Civic", null, null)
        );

        assertThat(exception.getAvailableVariants()).hasSize(2);
    }
}
