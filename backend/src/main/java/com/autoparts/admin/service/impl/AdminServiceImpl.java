package com.autoparts.admin.service.impl;

import com.autoparts.admin.dto.AdminOrderResponseDTO;
import com.autoparts.admin.dto.AdminProductRequestDTO;
import com.autoparts.admin.dto.DashboardStatisticsDTO;
import com.autoparts.admin.dto.UpdateOrderStatusDTO;
import com.autoparts.admin.service.AdminService;
import com.autoparts.dto.response.FitmentResponseDTO;
import com.autoparts.dto.response.PagedResponseDTO;
import com.autoparts.dto.response.ProductResponseDTO;
import com.autoparts.entity.Fitment;
import com.autoparts.entity.Product;
import com.autoparts.entity.Vehicle;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ConflictException;
import com.autoparts.exception.ResourceNotFoundException;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class AdminServiceImpl implements AdminService {

    private final ProductRepository productRepository;
    private final VehicleRepository vehicleRepository;
    private final FitmentRepository fitmentRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductMapper productMapper;
    private final FitmentMapper fitmentMapper;
    private final OrderService orderService;

    public AdminServiceImpl(
        ProductRepository productRepository,
        VehicleRepository vehicleRepository,
        FitmentRepository fitmentRepository,
        OrderRepository orderRepository,
        UserRepository userRepository,
        ProductMapper productMapper,
        FitmentMapper fitmentMapper,
        OrderService orderService
    ) {
        this.productRepository = productRepository;
        this.vehicleRepository = vehicleRepository;
        this.fitmentRepository = fitmentRepository;
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productMapper = productMapper;
        this.fitmentMapper = fitmentMapper;
        this.orderService = orderService;
    }

    @Override
    public ProductResponseDTO createProduct(AdminProductRequestDTO dto) {
        if (productRepository.existsBySku(dto.getSku().trim())) {
            throw new ConflictException("Product already exists with SKU: " + dto.getSku());
        }

        Product product = Product.builder()
            .sku(dto.getSku().trim())
            .name(dto.getName().trim())
            .description(dto.getDescription())
            .price(dto.getPrice())
            .stockQuantity(dto.getStockQuantity())
            .oemPartNumber(dto.getOemPartNumber())
            .category(dto.getCategory())
            .brand(dto.getBrand())
            .imageUrl(dto.getImageUrl())
            .active(dto.getActive() != null ? dto.getActive() : true)
            .build();

        Product saved = productRepository.save(product);
        return productMapper.toResponseDto(saved);
    }

    @Override
    public ProductResponseDTO updateProduct(Long id, AdminProductRequestDTO dto) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));

        if (!product.getSku().equalsIgnoreCase(dto.getSku().trim())
            && productRepository.existsBySku(dto.getSku().trim())) {
            throw new ConflictException("Another product already exists with SKU: " + dto.getSku());
        }

        product.setSku(dto.getSku().trim());
        product.setName(dto.getName().trim());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setStockQuantity(dto.getStockQuantity());
        product.setOemPartNumber(dto.getOemPartNumber());
        product.setCategory(dto.getCategory());
        product.setBrand(dto.getBrand());
        product.setImageUrl(dto.getImageUrl());
        if (dto.getActive() != null) {
            product.setActive(dto.getActive());
        }

        Product updated = productRepository.save(product);
        return productMapper.toResponseDto(updated);
    }

    @Override
    public ProductResponseDTO deleteProduct(Long id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));

        product.setActive(false);
        Product saved = productRepository.save(product);
        return productMapper.toResponseDto(saved);
    }

    @Override
    public ProductResponseDTO updateProductStock(Long id, Integer quantity) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + id));

        product.setStockQuantity(quantity);
        Product saved = productRepository.save(product);
        return productMapper.toResponseDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponseDTO<ProductResponseDTO> getAllProducts(Pageable pageable) {
        Page<Product> page = productRepository.findAll(pageable);
        List<ProductResponseDTO> content = page.getContent().stream()
            .map(productMapper::toResponseDto)
            .toList();

        return PagedResponseDTO.<ProductResponseDTO>builder()
            .content(content)
            .pageNumber(page.getNumber())
            .pageSize(page.getSize())
            .totalElements(page.getTotalElements())
            .totalPages(page.getTotalPages())
            .isLast(page.isLast())
            .build();
    }

    @Override
    public FitmentResponseDTO assignFitment(Long productId, Long vehicleId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + productId));

        Vehicle vehicle = vehicleRepository.findById(vehicleId)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with ID: " + vehicleId));

        if (fitmentRepository.existsByProductIdAndVehicleId(productId, vehicleId)) {
            throw new ConflictException("Fitment relationship already exists between Product " + productId + " and Vehicle " + vehicleId);
        }

        Fitment fitment = Fitment.builder()
            .product(product)
            .vehicle(vehicle)
            .build();

        Fitment saved = fitmentRepository.save(fitment);
        return fitmentMapper.toDto(saved);
    }

    @Override
    public void removeFitment(Long productId, Long vehicleId) {
        if (!fitmentRepository.existsByProductIdAndVehicleId(productId, vehicleId)) {
            throw new ResourceNotFoundException("Fitment relationship does not exist");
        }
        fitmentRepository.deleteByProductIdAndVehicleId(productId, vehicleId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<FitmentResponseDTO> getProductFitments(Long productId) {
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Product not found with ID: " + productId);
        }
        List<Fitment> fitments = fitmentRepository.findByProductId(productId);
        return fitments.stream()
            .map(fitmentMapper::toDto)
            .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PagedResponseDTO<AdminOrderResponseDTO> getOrders(OrderStatus orderStatus, PaymentStatus paymentStatus, Pageable pageable) {
        Page<Order> orderPage;
        if (orderStatus != null) {
            orderPage = orderRepository.findByOrderStatus(orderStatus, pageable);
        } else if (paymentStatus != null) {
            orderPage = orderRepository.findByPaymentStatus(paymentStatus, pageable);
        } else {
            orderPage = orderRepository.findAll(pageable);
        }

        List<AdminOrderResponseDTO> content = orderPage.getContent().stream()
            .map(this::toAdminOrderResponseDto)
            .toList();

        return PagedResponseDTO.<AdminOrderResponseDTO>builder()
            .content(content)
            .pageNumber(orderPage.getNumber())
            .pageSize(orderPage.getSize())
            .totalElements(orderPage.getTotalElements())
            .totalPages(orderPage.getTotalPages())
            .isLast(orderPage.isLast())
            .build();
    }

    @Override
    @Transactional(readOnly = true)
    public OrderResponseDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + id));
        return orderService.toOrderResponseDto(order);
    }

    @Override
    public OrderResponseDTO updateOrderStatus(Long id, UpdateOrderStatusDTO dto) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found with ID: " + id));

        OrderStatus currentStatus = order.getOrderStatus();
        OrderStatus newStatus = dto.getOrderStatus();

        if (order.getPaymentStatus() != PaymentStatus.PAID
            && (newStatus == OrderStatus.PROCESSING || newStatus == OrderStatus.SHIPPED || newStatus == OrderStatus.DELIVERED)) {
            throw new BadRequestException("Cannot transition an unpaid order to a fulfilled status without verified payment");
        }

        if (currentStatus == OrderStatus.DELIVERED || currentStatus == OrderStatus.CANCELLED) {
            throw new BadRequestException("Order is in a terminal status (" + currentStatus + ") and cannot be modified");
        }

        order.setOrderStatus(newStatus);
        Order updated = orderRepository.save(order);
        return orderService.toOrderResponseDto(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardStatisticsDTO getDashboardStatistics() {
        long totalUsers = userRepository.count();
        long totalProducts = productRepository.count();
        long totalOrders = orderRepository.count();
        BigDecimal totalRevenue = orderRepository.sumTotalPaidRevenue();
        long pendingOrders = orderRepository.countByOrderStatus(OrderStatus.PENDING);
        long lowStockProducts = productRepository.countLowStockProducts(10);

        return DashboardStatisticsDTO.builder()
            .totalUsers(totalUsers)
            .totalProducts(totalProducts)
            .totalOrders(totalOrders)
            .totalRevenue(totalRevenue)
            .pendingOrders(pendingOrders)
            .lowStockProducts(lowStockProducts)
            .build();
    }

    private AdminOrderResponseDTO toAdminOrderResponseDto(Order order) {
        return AdminOrderResponseDTO.builder()
            .id(order.getId())
            .orderNumber(order.getOrderNumber())
            .customerId(order.getUser() != null ? order.getUser().getId() : null)
            .customerEmail(order.getUser() != null ? order.getUser().getEmail() : null)
            .customerName(order.getUser() != null ? order.getUser().getFullName() : null)
            .totalAmount(order.getTotalAmount())
            .orderStatus(order.getOrderStatus())
            .paymentStatus(order.getPaymentStatus())
            .shippingAddress(order.getShippingAddress())
            .createdAt(order.getCreatedAt())
            .itemsCount(order.getItems() != null ? order.getItems().size() : 0)
            .build();
    }
}
