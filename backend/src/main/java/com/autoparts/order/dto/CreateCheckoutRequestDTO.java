package com.autoparts.order.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateCheckoutRequestDTO {

    @NotNull(message = "Shipping address is mandatory")
    @Valid
    private ShippingAddressDTO shippingAddress;

    @Valid
    private ShippingAddressDTO billingAddress;
}
