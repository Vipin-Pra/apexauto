package com.autoparts.repository;

import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.dao.DataIntegrityViolationException;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

@DataJpaTest
class FitmentRepositoryTest {

    @Autowired
    private FitmentRepository fitmentRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    private Product product;
    private Vehicle vehicle;

    @BeforeEach
    void setUp() {
        fitmentRepository.deleteAll();
        productRepository.deleteAll();
        vehicleRepository.deleteAll();

        vehicle = vehicleRepository.save(Vehicle.builder()
            .year(2021)
            .make("Toyota")
            .model("Camry")
            .submodel("SE")
            .engine("2.5L")
            .build());

        product = productRepository.save(Product.builder()
            .sku("OIL-FLT-01")
            .name("Premium Oil Filter")
            .price(new BigDecimal("9.99"))
            .stockQuantity(25)
            .active(true)
            .build());
    }

    @Test
    void testSaveAndCheckCompatibility() {
        fitmentRepository.save(Fitment.builder()
            .product(product)
            .vehicle(vehicle)
            .build());

        boolean exists = fitmentRepository.existsByProductIdAndVehicleId(product.getId(), vehicle.getId());
        assertThat(exists).isTrue();
    }

    @Test
    void testPreventDuplicateFitment() {
        fitmentRepository.saveAndFlush(Fitment.builder()
            .product(product)
            .vehicle(vehicle)
            .build());

        Fitment duplicate = Fitment.builder()
            .product(product)
            .vehicle(vehicle)
            .build();

        assertThrows(DataIntegrityViolationException.class, () -> {
            fitmentRepository.saveAndFlush(duplicate);
        });
    }

    @Test
    void testFindByProductId() {
        fitmentRepository.save(Fitment.builder()
            .product(product)
            .vehicle(vehicle)
            .build());

        List<Fitment> fitments = fitmentRepository.findByProductId(product.getId());
        assertThat(fitments).hasSize(1);
        assertThat(fitments.get(0).getVehicle().getModel()).isEqualTo("Camry");
    }
}
