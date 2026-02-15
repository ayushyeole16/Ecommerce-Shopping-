package com.example.payment_service.dto;

import java.util.UUID;
 
public class PaymentStatusRequest {
	
	private UUID orderId;
	private String status;

    // Getters and Setters
    public UUID getOrderId() {
        return orderId;
    }

    public void setOrderId(UUID orderId) {
        this.orderId = orderId;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
