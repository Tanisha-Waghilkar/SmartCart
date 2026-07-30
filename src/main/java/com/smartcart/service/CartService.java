package com.smartcart.service;

import com.smartcart.dto.AddToCartRequest;
import com.smartcart.dto.CartResponse;

public interface CartService {

    CartResponse addToCart(AddToCartRequest request);

    CartResponse getCart(Long userId);

    void removeFromCart(Long cartItemId);
}