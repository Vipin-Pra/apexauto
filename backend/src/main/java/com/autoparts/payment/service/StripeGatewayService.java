package com.autoparts.payment.service;

import com.autoparts.order.entity.Order;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.exception.StripeException;
import com.stripe.model.Event;
import com.stripe.model.checkout.Session;

public interface StripeGatewayService {

    Session createCheckoutSession(Order order, String customerEmail, String successUrl, String cancelUrl) throws StripeException;

    Event constructWebhookEvent(String payload, String sigHeader, String webhookSecret) throws SignatureVerificationException;
}
