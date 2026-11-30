package com.autoparts.cart.controller;

import com.autoparts.cart.dto.AddCartItemRequestDTO;
import com.autoparts.cart.dto.CartResponseDTO;
import com.autoparts.cart.dto.UpdateCartItemRequestDTO;
import com.autoparts.cart.service.CartService;
import com.autoparts.dto.response.ApiResponseDTO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/cart")
@Tag(name = "Shopping Cart", description = "Customer persistent shopping cart endpoints")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    @Operation(summary = "Get the current authenticated customer's shopping cart")
    public ResponseEntity<ApiResponseDTO<CartResponseDTO>> getCart(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        CartResponseDTO cart = cartService.getCartByUserEmail(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponseDTO.ok(cart));
    }

    @PostMapping("/items")
    @Operation(summary = "Add an item to the shopping cart")
    public ResponseEntity<ApiResponseDTO<CartResponseDTO>> addItem(
        @AuthenticationPrincipal UserDetails userDetails,
        @Valid @RequestBody AddCartItemRequestDTO request
    ) {
        CartResponseDTO cart = cartService.addItem(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponseDTO.ok("Item added to cart", cart));
    }

    @PutMapping("/items/{itemId}")
    @Operation(summary = "Update cart item quantity")
    public ResponseEntity<ApiResponseDTO<CartResponseDTO>> updateItem(
        @AuthenticationPrincipal UserDetails userDetails,
        @PathVariable Long itemId,
        @Valid @RequestBody UpdateCartItemRequestDTO request
    ) {
        CartResponseDTO cart = cartService.updateItem(userDetails.getUsername(), itemId, request);
        return ResponseEntity.ok(ApiResponseDTO.ok("Cart item updated", cart));
    }

    @DeleteMapping("/items/{itemId}")
    @Operation(summary = "Remove an item from the shopping cart")
    public ResponseEntity<ApiResponseDTO<CartResponseDTO>> removeItem(
        @AuthenticationPrincipal UserDetails userDetails,
        @PathVariable Long itemId
    ) {
        CartResponseDTO cart = cartService.removeItem(userDetails.getUsername(), itemId);
        return ResponseEntity.ok(ApiResponseDTO.ok("Item removed from cart", cart));
    }

    @DeleteMapping
    @Operation(summary = "Clear all items from the shopping cart")
    public ResponseEntity<ApiResponseDTO<String>> clearCart(
        @AuthenticationPrincipal UserDetails userDetails
    ) {
        cartService.clearCart(userDetails.getUsername());
        return ResponseEntity.ok(ApiResponseDTO.ok("Cart cleared successfully", null));
    }
}
