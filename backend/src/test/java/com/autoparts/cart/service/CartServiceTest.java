package com.autoparts.cart.service;

import com.autoparts.cart.dto.AddCartItemRequestDTO;
import com.autoparts.cart.dto.CartResponseDTO;
import com.autoparts.cart.dto.UpdateCartItemRequestDTO;
import com.autoparts.cart.entity.Cart;
import com.autoparts.cart.entity.CartItem;
import com.autoparts.cart.repository.CartItemRepository;
import com.autoparts.cart.repository.CartRepository;
import com.autoparts.cart.service.impl.CartServiceImpl;
import com.autoparts.entity.Product;
import com.autoparts.exception.BadRequestException;
import com.autoparts.repository.ProductRepository;
import com.autoparts.user.entity.User;
import com.autoparts.user.service.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CartServiceTest {

    @Mock
    private CartRepository cartRepository;

    @Mock
    private CartItemRepository cartItemRepository;

    @Mock
    private ProductRepository productRepository;

    @Mock
    private UserService userService;

    private CartService cartService;

    private User user;
    private Cart cart;
    private Product product;

    @BeforeEach
    void setUp() {
        cartService = new CartServiceImpl(cartRepository, cartItemRepository, productRepository, userService);

        user = User.builder().id(1L).email("user@example.com").build();
        cart = Cart.builder().id(10L).user(user).items(new ArrayList<>()).build();
        product = Product.builder()
            .id(100L)
            .name("Ceramic Brake Pads")
            .sku("BRK-100")
            .price(new BigDecimal("49.99"))
            .stockQuantity(20)
            .active(true)
            .build();
    }

    @Test
    void testAddItemSuccess() {
        AddCartItemRequestDTO request = AddCartItemRequestDTO.builder()
            .productId(100L)
            .quantity(2)
            .build();

        when(userService.getUserEntityByEmail("user@example.com")).thenReturn(user);
        when(cartRepository.findByUserId(1L)).thenReturn(Optional.of(cart));
        when(productRepository.findById(100L)).thenReturn(Optional.of(product));
        when(cartItemRepository.findByCartIdAndProductId(10L, 100L)).thenReturn(Optional.empty());

        CartItem createdItem = CartItem.builder().id(1L).cart(cart).product(product).quantity(2).build();
        when(cartItemRepository.save(any(CartItem.class))).thenReturn(createdItem);
        when(cartRepository.findByUserEmailWithItems("user@example.com")).thenReturn(Optional.of(cart));

        CartResponseDTO response = cartService.addItem("user@example.com", request);

        assertThat(response.getTotalItems()).isEqualTo(2);
        assertThat(response.getSubtotal()).isEqualByComparingTo(new BigDecimal("99.98"));
    }

    @Test
    void testAddItemInsufficientStockThrowsBadRequest() {
        AddCartItemRequestDTO request = AddCartItemRequestDTO.builder()
            .productId(100L)
            .quantity(50)
            .build();

        when(userService.getUserEntityByEmail("user@example.com")).thenReturn(user);
        when(cartRepository.findByUserId(1L)).thenReturn(Optional.of(cart));
        when(productRepository.findById(100L)).thenReturn(Optional.of(product));

        assertThrows(BadRequestException.class, () -> cartService.addItem("user@example.com", request));
    }

    @Test
    void testUpdateItemQuantitySuccess() {
        UpdateCartItemRequestDTO request = UpdateCartItemRequestDTO.builder()
            .quantity(3)
            .build();

        CartItem item = CartItem.builder().id(5L).cart(cart).product(product).quantity(1).build();
        cart.getItems().add(item);

        when(userService.getUserEntityByEmail("user@example.com")).thenReturn(user);
        when(cartRepository.findByUserId(1L)).thenReturn(Optional.of(cart));
        when(cartItemRepository.findByIdAndCartUserId(5L, 1L)).thenReturn(Optional.of(item));
        when(cartRepository.findByUserEmailWithItems("user@example.com")).thenReturn(Optional.of(cart));

        CartResponseDTO response = cartService.updateItem("user@example.com", 5L, request);

        assertThat(item.getQuantity()).isEqualTo(3);
        assertThat(response.getSubtotal()).isEqualByComparingTo(new BigDecimal("149.97"));
    }
}
