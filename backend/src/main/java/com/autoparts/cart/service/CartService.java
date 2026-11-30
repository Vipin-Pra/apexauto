package com.autoparts.cart.service;

import com.autoparts.cart.dto.AddCartItemRequestDTO;
import com.autoparts.cart.dto.CartResponseDTO;
import com.autoparts.cart.dto.UpdateCartItemRequestDTO;
import com.autoparts.cart.entity.Cart;
import com.autoparts.user.entity.User;

public interface CartService {

    CartResponseDTO getCartByUserEmail(String email);

    CartResponseDTO addItem(String email, AddCartItemRequestDTO request);

    CartResponseDTO updateItem(String email, Long itemId, UpdateCartItemRequestDTO request);

    CartResponseDTO removeItem(String email, Long itemId);

    void clearCart(String email);

    Cart getOrCreateCartEntity(User user);
}
