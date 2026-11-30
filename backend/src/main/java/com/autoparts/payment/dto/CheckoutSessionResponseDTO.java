package com.autoparts.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CheckoutSessionResponseDTO {

    private Long orderId;
    private String orderNumber;
    private String stripeSessionId;
    private String checkoutUrl;
}
