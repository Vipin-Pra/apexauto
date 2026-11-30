package com.autoparts.repository;

import com.autoparts.entity.Vehicle;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class VehicleRepositoryTest {

    @Autowired
    private VehicleRepository vehicleRepository;

    @BeforeEach
    void setUp() {
        vehicleRepository.deleteAll();

        Vehicle civic1 = Vehicle.builder()
            .year(2020)
            .make("Honda")
            .model("Civic")
            .submodel("LX")
            .engine("2.0L I4")
            .build();

        Vehicle civic2 = Vehicle.builder()
            .year(2020)
            .make("Honda")
            .model("Civic")
            .submodel("EX")
            .engine("1.5L Turbo")
            .build();

        Vehicle accord = Vehicle.builder()
            .year(2020)
            .make("Honda")
            .model("Accord")
            .submodel("Sport")
            .engine("2.0L Turbo")
            .build();

        Vehicle camry = Vehicle.builder()
            .year(2021)
            .make("Toyota")
            .model("Camry")
            .submodel("LE")
            .engine("2.5L I4")
            .build();

        vehicleRepository.saveAll(List.of(civic1, civic2, accord, camry));
    }

    @Test
    void testFindDistinctYears() {
        List<Integer> years = vehicleRepository.findDistinctYears();
        assertThat(years).containsExactly(2021, 2020);
    }

    @Test
    void testFindDistinctMakesByYear() {
        List<String> makes = vehicleRepository.findDistinctMakesByYear(2020);
        assertThat(makes).containsExactly("Honda");
    }

    @Test
    void testFindDistinctModelsByYearAndMake() {
        List<String> models = vehicleRepository.findDistinctModelsByYearAndMake(2020, "honda");
        assertThat(models).containsExactly("Accord", "Civic");
    }

    @Test
    void testFindVariants() {
        List<Vehicle> variants = vehicleRepository.findVariants(2020, "Honda", "Civic");
        assertThat(variants).hasSize(2);
    }

    @Test
    void testResolveVehicleVariantsExact() {
        List<Vehicle> resolved = vehicleRepository.resolveVehicleVariants(2020, "Honda", "Civic", "EX", "1.5L Turbo");
        assertThat(resolved).hasSize(1);
        assertThat(resolved.get(0).getSubmodel()).isEqualTo("EX");
    }

    @Test
    void testResolveVehicleVariantsAmbiguous() {
        List<Vehicle> resolved = vehicleRepository.resolveVehicleVariants(2020, "Honda", "Civic", null, null);
        assertThat(resolved).hasSize(2);
    }
}
