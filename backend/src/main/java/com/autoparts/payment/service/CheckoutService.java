package com.autoparts.payment.service;

import com.autoparts.order.dto.CreateCheckoutRequestDTO;
import com.autoparts.payment.dto.CheckoutSessionResponseDTO;

public interface CheckoutService {

    CheckoutSessionResponseDTO createCheckoutSession(String email, CreateCheckoutRequestDTO request);
}
