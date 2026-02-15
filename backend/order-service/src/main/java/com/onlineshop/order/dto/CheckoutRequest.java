package com.onlineshop.order.dto;

import java.util.List;

public class CheckoutRequest {
    private String address;
    private String phoneNumber;
    private Double totalAmount;
    private List<OrderItemDto> items;

    public CheckoutRequest() {
    }

    public CheckoutRequest(String address, String phoneNumber, Double totalAmount, List<OrderItemDto> items) {
        this.address = address;
        this.phoneNumber = phoneNumber;
        this.totalAmount = totalAmount;
        this.items = items;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public List<OrderItemDto> getItems() {
        return items;
    }

    public void setItems(List<OrderItemDto> items) {
        this.items = items;
    }
}