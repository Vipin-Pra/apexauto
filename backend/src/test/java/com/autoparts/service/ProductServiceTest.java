package com.autoparts.service;

import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.dto.response.ProductSummaryDTO;
import com.autoparts.dto.response.VehicleDTO;
import com.autoparts.entity.Product;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.mapper.ProductMapper;
import com.autoparts.repository.ProductRepository;
import com.autoparts.service.impl.ProductServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProductServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private VehicleService vehicleService;

    private ProductMapper productMapper;
    private ProductService productService;

    @BeforeEach
    void setUp() {
        productMapper = new ProductMapper();
        productService = new ProductServiceImpl(productRepository, vehicleService, productMapper);
    }

    @Test
    void testGetProductByIdSuccess() {
        Product product = Product.builder()
            .id(1L)
            .sku("BRK-100")
            .name("Brake Rotor")
            .price(new BigDecimal("79.99"))
            .stockQuantity(15)
            .active(true)
            .build();

        when(productRepository.findById(1L)).thenReturn(Optional.of(product));

        ProductResponseDTO response = productService.getProductById(1L);
        assertThat(response.getSku()).isEqualTo("BRK-100");
        assertThat(response.getPrice()).isEqualTo(new BigDecimal("79.99"));
    }

    @Test
    void testGetProductByIdNotFound() {
        when(productRepository.findById(99L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> productService.getProductById(99L));
    }

    @Test
    void testGetAllProductsPagination() {
        Product p1 = Product.builder().id(1L).sku("A").name("Part A").price(BigDecimal.TEN).stockQuantity(5).active(true).build();
        Product p2 = Product.builder().id(2L).sku("B").name("Part B").price(BigDecimal.ONE).stockQuantity(10).active(true).build();

        Pageable pageable = PageRequest.of(0, 10);
        when(productRepository.searchProducts(null, null, true, pageable))
            .thenReturn(new PageImpl<>(List.of(p1, p2), pageable, 2));

        PagedResponseDTO<ProductSummaryDTO> result = productService.getAllProducts(null, null, true, pageable);
        assertThat(result.getContent()).hasSize(2);
        assertThat(result.getTotalElements()).isEqualTo(2);
    }

    @Test
    void testGetProductsByYmm() {
        VehicleDTO resolved = VehicleDTO.builder().id(10L).year(2020).make("Honda").model("Civic").build();
        when(vehicleService.resolveVehicle(2020, "Honda", "Civic", "EX", "2.0L")).thenReturn(resolved);

        Product p = Product.builder().id(1L).sku("BRK-01").name("Brembo Pads").price(BigDecimal.TEN).stockQuantity(5).active(true).build();
        Pageable pageable = PageRequest.of(0, 10);
        when(productRepository.findProductsByVehicleId(10L, true, pageable))
            .thenReturn(new PageImpl<>(List.of(p), pageable, 1));

        PagedResponseDTO<ProductSummaryDTO> result = productService.getProductsByYmm(2020, "Honda", "Civic", "EX", "2.0L", true, pageable);
        assertThat(result.getContent()).hasSize(1);
        assertThat(result.getContent().get(0).getSku()).isEqualTo("BRK-01");
    }
}
