package com.smartcart.service.impl;

import com.smartcart.dto.AddToCartRequest;
import com.smartcart.dto.CartItemResponse;
import com.smartcart.dto.CartResponse;
import com.smartcart.entity.Cart;
import com.smartcart.entity.CartItem;
import com.smartcart.entity.Product;
import com.smartcart.entity.User;
import com.smartcart.repository.CartItemRepository;
import com.smartcart.repository.CartRepository;
import com.smartcart.repository.ProductRepository;
import com.smartcart.repository.UserRepository;
import com.smartcart.service.CartService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public CartServiceImpl(CartRepository cartRepository,
                           CartItemRepository cartItemRepository,
                           UserRepository userRepository,
                           ProductRepository productRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Override
    public CartResponse addToCart(AddToCartRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Cart cart = cartRepository.findByUser(user).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            return cartRepository.save(newCart);
        });

        CartItem cartItem = cartItemRepository
                .findByCartAndProduct(cart, product)
                .orElse(new CartItem());

        cartItem.setCart(cart);
        cartItem.setProduct(product);
        cartItem.setQuantity(request.getQuantity());
        cartItem.setPrice(product.getPrice());

        cartItemRepository.save(cartItem);

        return getCart(user.getId());
    }

    @Override
    public CartResponse getCart(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        List<CartItem> items = cartItemRepository.findByCart(cart);

        List<CartItemResponse> responses = new ArrayList<>();

        BigDecimal total = BigDecimal.ZERO;

        for (CartItem item : items) {

            BigDecimal itemTotal =
                    item.getPrice().multiply(
                            BigDecimal.valueOf(item.getQuantity()));

            total = total.add(itemTotal);

            responses.add(new CartItemResponse(
                    item.getProduct().getId(),
                    item.getProduct().getProductName(),
                    item.getQuantity(),
                    item.getPrice(),
                    itemTotal
            ));
        }

        cart.setTotalAmount(total);
        cartRepository.save(cart);

        CartResponse response = new CartResponse();
        response.setCartId(cart.getId());
        response.setUserId(userId);
        response.setItems(responses);
        response.setTotalAmount(total);

        return response;
    }

    @Override
    public void removeFromCart(Long cartItemId) {

        cartItemRepository.deleteById(cartItemId);
    }
}