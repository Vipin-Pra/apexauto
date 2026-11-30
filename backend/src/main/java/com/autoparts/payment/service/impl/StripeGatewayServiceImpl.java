package com.autoparts.payment.service.impl;

import com.autoparts.order.entity.Order;
import com.autoparts.order.entity.OrderItem;
import com.autoparts.payment.service.StripeGatewayService;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.exception.StripeException;
import com.stripe.model.Event;
import com.stripe.model.checkout.Session;
import com.stripe.net.RequestOptions;
import com.stripe.net.Webhook;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

@Service
public class StripeGatewayServiceImpl implements StripeGatewayService {

    private final String currency;

    public StripeGatewayServiceImpl(@Value("${stripe.currency:usd}") String currency) {
        this.currency = currency.toLowerCase();
    }

    @Override
    public Session createCheckoutSession(
        Order order,
        String customerEmail,
        String successUrl,
        String cancelUrl
    ) throws StripeException {

        List<SessionCreateParams.LineItem> lineItems = new ArrayList<>();

        for (OrderItem item : order.getItems()) {
            long unitAmountCents = item.getUnitPrice().multiply(BigDecimal.valueOf(100)).longValue();

            SessionCreateParams.LineItem lineItem = SessionCreateParams.LineItem.builder()
                .setQuantity((long) item.getQuantity())
                .setPriceData(
                    SessionCreateParams.LineItem.PriceData.builder()
                        .setCurrency(currency)
                        .setUnitAmount(unitAmountCents)
                        .setProductData(
                            SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                .setName(item.getProductName())
                                .setDescription("SKU: " + item.getSku())
                                .build()
                        )
                        .build()
                )
                .build();
            lineItems.add(lineItem);
        }

        long expiresAtEpochSeconds = Instant.now().plus(30, ChronoUnit.MINUTES).getEpochSecond();

        SessionCreateParams params = SessionCreateParams.builder()
            .setMode(SessionCreateParams.Mode.PAYMENT)
            .setCustomerEmail(customerEmail)
            .setClientReferenceId(order.getId().toString())
            .putMetadata("orderId", order.getId().toString())
            .putMetadata("orderNumber", order.getOrderNumber())
            .setExpiresAt(expiresAtEpochSeconds)
            .setSuccessUrl(successUrl + "?session_id={CHECKOUT_SESSION_ID}&order_number=" + order.getOrderNumber())
            .setCancelUrl(cancelUrl + "?order_number=" + order.getOrderNumber())
            .addAllLineItem(lineItems)
            .build();

        RequestOptions options = RequestOptions.builder()
            .setIdempotencyKey("checkout-" + order.getOrderNumber())
            .build();

        return Session.create(params, options);
    }

    @Override
    public Event constructWebhookEvent(String payload, String sigHeader, String webhookSecret) throws SignatureVerificationException {
        return Webhook.constructEvent(payload, sigHeader, webhookSecret);
    }
}
