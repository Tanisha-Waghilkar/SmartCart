package com.smartcart.service;

import com.smartcart.dto.PaymentRequest;
import com.smartcart.dto.PaymentResponse;

public interface PaymentService {

    PaymentResponse makePayment(PaymentRequest request);

}