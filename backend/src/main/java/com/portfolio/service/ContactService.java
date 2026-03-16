package com.portfolio.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.portfolio.model.ContactRequest;

@Service
public class ContactService {

    private static final Logger logger = LoggerFactory.getLogger(ContactService.class);

    public void processContactRequest(ContactRequest request) {
        // In a real application, you would send an email here
        // For now, just log the message
        logger.info("Received contact request from: {}", request.getName());
        logger.info("Email: {}", request.getEmail());
        logger.info("Subject: {}", request.getSubject());
        logger.info("Message: {}", request.getMessage());

        // Simulate processing time
        try {
            Thread.sleep(1000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}