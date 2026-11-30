package com.autoparts.payment.controller;

import com.autoparts.dto.response.ApiResponseDTO;
import com.autoparts.order.dto.CreateCheckoutRequestDTO;
import com.autoparts.payment.dto.CheckoutSessionResponseDTO;
import com.autoparts.payment.service.CheckoutService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/checkout")
@Tag(name = "Checkout & Payments", description = "Stripe hosted checkout session creation and order initiation")
public class CheckoutController {

    private final CheckoutService checkoutService;

    public CheckoutController(CheckoutService checkoutService) {
        this.checkoutService = checkoutService;
    }

    @PostMapping("/session")
    @Operation(summary = "Initiate checkout and create Stripe hosted payment session")
    public ResponseEntity<ApiResponseDTO<CheckoutSessionResponseDTO>> createSession(
        @AuthenticationPrincipal UserDetails userDetails,
        @Valid @RequestBody CreateCheckoutRequestDTO request
    ) {
        CheckoutSessionResponseDTO response = checkoutService.createCheckoutSession(userDetails.getUsername(), request);
        return ResponseEntity.ok(ApiResponseDTO.ok("Checkout session created successfully", response));
    }
}
