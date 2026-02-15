package com.onlineshop.order.service;


import com.onlineshop.order.dto.CheckoutRequest;
import com.onlineshop.order.model.Order;
import com.onlineshop.order.constant.OrderStatus;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public interface OrderService {
    Order placeOrder(Long userId, CheckoutRequest checkoutRequest);

    Order getOrderById(Long orderId, Long userId);

    List<Order> getOrdersById(Long userId);

    Order updateOrderStatus(Long orderId, OrderStatus status);

    Order cancelOrder(Long orderId, Long userId);

    void deleteOrder(Long orderId, Long userId);
}