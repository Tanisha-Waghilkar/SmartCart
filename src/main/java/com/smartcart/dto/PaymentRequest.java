package com.smartcart.dto;

import com.smartcart.enums.PaymentMethod;
import lombok.Data;

@Data
public class PaymentRequest {

    private Long orderId;

    private PaymentMethod paymentMethod;

}