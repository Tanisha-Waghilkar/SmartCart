package com.smartcart.dto;

import com.smartcart.enums.OrderStatus;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class OrderResponse {

    private Long orderId;

    private Long userId;

    private OrderStatus orderStatus;

    private BigDecimal totalAmount;

    private List<OrderItemResponse> items;
}