package com.smartcart.service;

import com.smartcart.dto.CheckoutRequest;
import com.smartcart.dto.OrderResponse;

import java.util.List;

public interface OrderService {

    OrderResponse checkout(CheckoutRequest request);

    List<OrderResponse> getOrders(Long userId);

    String cancelOrder(Long orderId);
}