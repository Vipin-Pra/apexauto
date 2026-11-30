package com.autoparts.payment.service;

public interface WebhookService {

    void handleStripeWebhook(String payload, String sigHeader);
}
