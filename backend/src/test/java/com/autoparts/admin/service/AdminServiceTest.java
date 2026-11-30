package com.autoparts.admin.service;

import com.autoparts.admin.dto.AdminProductRequestDTO;
import com.autoparts.admin.dto.DashboardStatisticsDTO;
import com.autoparts.admin.dto.UpdateOrderStatusDTO;
import com.autoparts.admin.service.impl.AdminServiceImpl;
import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ConflictException;
import com.autoparts.mapper.FitmentMapper;
import com.autoparts.mapper.ProductMapper;
import com.autoparts.order.dto.OrderResponseDTO;
import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderStatus;
import com.autoparts.order.entity.PaymentStatus;
import com.autoparts.order.repository.OrderRepository;
import com.autoparts.order.service.OrderService;
import com.autoparts.repository.FitmentRepository;
import com.autoparts.repository.ProductRepository;
import com.autoparts.repository.VehicleRepository;
import com.autoparts.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AdminServiceTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private VehicleRepository vehicleRepository;

    @Mock
    private FitmentRepository fitmentRepository;

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private OrderService orderService;

    private ProductMapper productMapper;
    private FitmentMapper fitmentMapper;
    private AdminService adminService;

    @BeforeEach
    void setUp() {
        productMapper = new ProductMapper();
        fitmentMapper = new FitmentMapper();
        adminService = new AdminServiceImpl(
            productRepository,
            vehicleRepository,
            fitmentRepository,
            orderRepository,
            userRepository,
            productMapper,
            fitmentMapper,
            orderService
        );
    }

    @Test
    void testCreateProductSuccess() {
        AdminProductRequestDTO request = AdminProductRequestDTO.builder()
            .sku("ALT-900")
            .name("High Output Alternator")
            .price(new BigDecimal("189.99"))
            .stockQuantity(12)
            .category("Electrical")
            .brand("Denso")
            .active(true)
            .build();

        when(productRepository.existsBySku("ALT-900")).thenReturn(false);
        when(productRepository.save(any(Product.class))).thenAnswer(inv -> {
            Product p = inv.getArgument(0);
            p.setId(10L);
            return p;
        });

        ProductResponseDTO response = adminService.createProduct(request);

        assertThat(response.getId()).isEqualTo(10L);
        assertThat(response.getSku()).isEqualTo("ALT-900");
    }

    @Test
    void testCreateProductDuplicateSkuThrowsConflict() {
        AdminProductRequestDTO request = AdminProductRequestDTO.builder()
            .sku("EXISTING-SKU")
            .name("Part")
            .price(BigDecimal.TEN)
            .stockQuantity(5)
            .build();

        when(productRepository.existsBySku("EXISTING-SKU")).thenReturn(true);

        assertThrows(ConflictException.class, () -> adminService.createProduct(request));
    }

    @Test
    void testSoftDeleteProductDeactivates() {
        Product product = Product.builder().id(1L).active(true).build();
        when(productRepository.findById(1L)).thenReturn(Optional.of(product));
        when(productRepository.save(product)).thenReturn(product);

        ProductResponseDTO response = adminService.deleteProduct(1L);

        assertThat(response.getActive()).isFalse();
    }

    @Test
    void testAssignFitmentDuplicateThrowsConflict() {
        when(productRepository.findById(1L)).thenReturn(Optional.of(Product.builder().id(1L).build()));
        when(vehicleRepository.findById(2L)).thenReturn(Optional.of(Vehicle.builder().id(2L).build()));
        when(fitmentRepository.existsByProductIdAndVehicleId(1L, 2L)).thenReturn(true);

        assertThrows(ConflictException.class, () -> adminService.assignFitment(1L, 2L));
    }

    @Test
    void testUpdateOrderStatusDisallowsFulfillingUnpaidOrder() {
        Order order = Order.builder()
            .id(1L)
            .orderStatus(OrderStatus.PENDING)
            .paymentStatus(PaymentStatus.UNPAID)
            .build();

        when(orderRepository.findById(1L)).thenReturn(Optional.of(order));

        UpdateOrderStatusDTO dto = UpdateOrderStatusDTO.builder()
            .orderStatus(OrderStatus.PROCESSING)
            .build();

        assertThrows(BadRequestException.class, () -> adminService.updateOrderStatus(1L, dto));
    }

    @Test
    void testGetDashboardStatistics() {
        when(userRepository.count()).thenReturn(150L);
        when(productRepository.count()).thenReturn(350L);
        when(orderRepository.count()).thenReturn(85L);
        when(orderRepository.sumTotalPaidRevenue()).thenReturn(new BigDecimal("12450.00"));
        when(orderRepository.countByOrderStatus(OrderStatus.PENDING)).thenReturn(8L);
        when(productRepository.countLowStockProducts(10)).thenReturn(4L);

        DashboardStatisticsDTO stats = adminService.getDashboardStatistics();

        assertThat(stats.getTotalUsers()).isEqualTo(150L);
        assertThat(stats.getTotalProducts()).isEqualTo(350L);
        assertThat(stats.getTotalOrders()).isEqualTo(85L);
        assertThat(stats.getTotalRevenue()).isEqualByComparingTo(new BigDecimal("12450.00"));
        assertThat(stats.getPendingOrders()).isEqualTo(8L);
        assertThat(stats.getLowStockProducts()).isEqualTo(4L);
    }
}
