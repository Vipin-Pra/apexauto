package com.autoparts.cart.service.impl;

import com.autoparts.cart.dto.AddCartItemRequestDTO;
import com.autoparts.cart.dto.CartItemResponseDTO;
import com.autoparts.cart.dto.CartResponseDTO;
import com.autoparts.cart.dto.UpdateCartItemRequestDTO;
import com.autoparts.cart.entity.Cart;
import com.autoparts.cart.entity.CartItem;
import com.autoparts.cart.repository.CartItemRepository;
import com.autoparts.cart.repository.CartRepository;
import com.autoparts.cart.service.CartService;
import com.autoparts.entity.Product;
import com.autoparts.exception.BadRequestException;
import com.autoparts.exception.ResourceNotFoundException;
import com.autoparts.repository.ProductRepository;
import com.autoparts.user.entity.User;
import com.autoparts.user.service.UserService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserService userService;

    public CartServiceImpl(
        CartRepository cartRepository,
        CartItemRepository cartItemRepository,
        ProductRepository productRepository,
        UserService userService
    ) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userService = userService;
    }

    @Override
    @Transactional(readOnly = true)
    public CartResponseDTO getCartByUserEmail(String email) {
        User user = userService.getUserEntityByEmail(email);
        Cart cart = getOrCreateCartEntity(user);
        return toCartResponseDto(cart);
    }

    @Override
    public CartResponseDTO addItem(String email, AddCartItemRequestDTO request) {
        User user = userService.getUserEntityByEmail(email);
        Cart cart = getOrCreateCartEntity(user);

        Product product = productRepository.findById(request.getProductId())
            .orElseThrow(() -> new ResourceNotFoundException("Product not found with ID: " + request.getProductId()));

        if (!Boolean.TRUE.equals(product.getActive())) {
            throw new BadRequestException("Product is inactive and cannot be added to cart");
        }

        Optional<CartItem> existingItemOpt = cartItemRepository.findByCartIdAndProductId(cart.getId(), product.getId());

        int targetQuantity = request.getQuantity();
        if (existingItemOpt.isPresent()) {
            targetQuantity += existingItemOpt.get().getQuantity();
        }

        if (product.getStockQuantity() < targetQuantity) {
            throw new BadRequestException(
                String.format("Insufficient stock. Available: %d, Requested: %d", product.getStockQuantity(), targetQuantity)
            );
        }

        if (existingItemOpt.isPresent()) {
            CartItem item = existingItemOpt.get();
            item.setQuantity(targetQuantity);
            cartItemRepository.save(item);
        } else {
            CartItem newItem = CartItem.builder()
                .cart(cart)
                .product(product)
                .quantity(request.getQuantity())
                .build();
            cart.getItems().add(newItem);
            cartItemRepository.save(newItem);
        }

        Cart updatedCart = cartRepository.findByUserEmailWithItems(email).orElse(cart);
        return toCartResponseDto(updatedCart);
    }

    @Override
    public CartResponseDTO updateItem(String email, Long itemId, UpdateCartItemRequestDTO request) {
        User user = userService.getUserEntityByEmail(email);
        Cart cart = getOrCreateCartEntity(user);

        CartItem item = cartItemRepository.findByIdAndCartUserId(itemId, user.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found or does not belong to your cart"));

        Product product = item.getProduct();
        if (product.getStockQuantity() < request.getQuantity()) {
            throw new BadRequestException(
                String.format("Insufficient stock. Available: %d, Requested: %d", product.getStockQuantity(), request.getQuantity())
            );
        }

        item.setQuantity(request.getQuantity());
        cartItemRepository.save(item);

        Cart updatedCart = cartRepository.findByUserEmailWithItems(email).orElse(cart);
        return toCartResponseDto(updatedCart);
    }

    @Override
    public CartResponseDTO removeItem(String email, Long itemId) {
        User user = userService.getUserEntityByEmail(email);
        Cart cart = getOrCreateCartEntity(user);

        CartItem item = cartItemRepository.findByIdAndCartUserId(itemId, user.getId())
            .orElseThrow(() -> new ResourceNotFoundException("Cart item not found or does not belong to your cart"));

        cart.getItems().remove(item);
        cartItemRepository.delete(item);

        Cart updatedCart = cartRepository.findByUserEmailWithItems(email).orElse(cart);
        return toCartResponseDto(updatedCart);
    }

    @Override
    public void clearCart(String email) {
        User user = userService.getUserEntityByEmail(email);
        Cart cart = getOrCreateCartEntity(user);
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    @Override
    public Cart getOrCreateCartEntity(User user) {
        return cartRepository.findByUserId(user.getId())
            .orElseGet(() -> {
                Cart newCart = Cart.builder()
                    .user(user)
                    .items(new ArrayList<>())
                    .build();
                return cartRepository.save(newCart);
            });
    }

    private CartResponseDTO toCartResponseDto(Cart cart) {
        List<CartItemResponseDTO> itemDtos = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        int totalItemsCount = 0;

        if (cart.getItems() != null) {
            for (CartItem item : cart.getItems()) {
                Product product = item.getProduct();
                BigDecimal unitPrice = product.getPrice();
                BigDecimal itemTotal = unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()));
                subtotal = subtotal.add(itemTotal);
                totalItemsCount += item.getQuantity();

                itemDtos.add(CartItemResponseDTO.builder()
                    .id(item.getId())
                    .productId(product.getId())
                    .sku(product.getSku())
                    .productName(product.getName())
                    .imageUrl(product.getImageUrl())
                    .unitPrice(unitPrice)
                    .quantity(item.getQuantity())
                    .itemSubtotal(itemTotal)
                    .build());
            }
        }

        return CartResponseDTO.builder()
            .id(cart.getId())
            .items(itemDtos)
            .totalItems(totalItemsCount)
            .subtotal(subtotal)
            .build();
    }
}
