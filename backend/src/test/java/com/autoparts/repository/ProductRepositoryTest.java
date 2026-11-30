package com.autoparts.repository;

import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class ProductRepositoryTest {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private FitmentRepository fitmentRepository;

    private Product product1;
    private Product product2;
    private Vehicle vehicle;

    @BeforeEach
    void setUp() {
        fitmentRepository.deleteAll();
        productRepository.deleteAll();
        vehicleRepository.deleteAll();

        vehicle = vehicleRepository.save(Vehicle.builder()
            .year(2020)
            .make("Honda")
            .model("Civic")
            .submodel("EX")
            .engine("2.0L")
            .build());

        product1 = productRepository.save(Product.builder()
            .sku("BRK-001")
            .name("Ceramic Front Brake Pads")
            .description("High performance brake pads")
            .price(new BigDecimal("59.99"))
            .stockQuantity(50)
            .oemPartNumber("OEM-BRK-100")
            .category("Brakes")
            .brand("Brembo")
            .active(true)
            .build());

        product2 = productRepository.save(Product.builder()
            .sku("SPK-002")
            .name("Iridium Spark Plug")
            .description("Long lasting spark plug")
            .price(new BigDecimal("12.50"))
            .stockQuantity(100)
            .oemPartNumber("OEM-SPK-200")
            .category("Ignition")
            .brand("Bosch")
            .active(false)
            .build());

        fitmentRepository.save(Fitment.builder()
            .product(product1)
            .vehicle(vehicle)
            .build());
    }

    @Test
    void testSearchProductsByQuery() {
        Page<Product> result = productRepository.searchProducts("Brake", null, null, PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getSku()).isEqualTo("BRK-001");
    }

    @Test
    void testSearchProductsByCategory() {
        Page<Product> result = productRepository.searchProducts(null, "Brakes", null, PageRequest.of(0, 10));
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getName()).isEqualTo("Ceramic Front Brake Pads");
    }

    @Test
    void testFindProductsByVehicleId() {
        Page<Product> compatibleProducts = productRepository.findProductsByVehicleId(vehicle.getId(), true, PageRequest.of(0, 10));
        assertThat(compatibleProducts.getContent()).hasSize(1);
        assertThat(compatibleProducts.getContent().get(0).getSku()).isEqualTo("BRK-001");
    }

    @Test
    void testFindByIdForUpdate() {
        Optional<Product> lockedProduct = productRepository.findByIdForUpdate(product1.getId());
        assertThat(lockedProduct).isPresent();
        assertThat(lockedProduct.get().getStockQuantity()).isEqualTo(50);
    }
}
