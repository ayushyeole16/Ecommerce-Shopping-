//package com.onlineshop.order.service.implementation;
//
//
//import com.onlineshop.order.dto.CheckoutRequest;
//import com.onlineshop.order.model.*;
//import com.onlineshop.order.repository.OrderRepository;
//import com.onlineshop.order.repository.CartRepository;
//import com.onlineshop.order.service.OrderService;
//import com.onlineshop.order.constant.OrderStatus;
//import com.onlineshop.order.event.OrderPlaceEvent;
//import com.onlineshop.order.kafka.OrderProducer;
//import java.time.LocalDateTime;
// 
//
//import jakarta.transaction.Transactional;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.time.LocalDateTime;
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Optional;
//
//@Service
//public class OrderServiceImpl implements OrderService {
//
//    @Autowired
//    private OrderRepository orderRepository;
//
//    @Autowired
//    private CartRepository cartRepository;
//
//    // Example price fetcher; replace with real product service call
//    private double fetchPrice(Long productId) {
//        return 10.0;
//    }
//
//    @Override
//    @Transactional
//    public Order placeOrder(Long userId, CheckoutRequest checkoutRequest) {
//        Cart cart = cartRepository.findByUserId(userId);
//        if (cart == null || cart.getItems().isEmpty())
//            throw new RuntimeException("Cart is empty");
//
//        Order order = new Order();
//        order.setUserId(userId);
//        order.setStatus(OrderStatus.PENDING.name());
//        order.setPaymentStatus("PENDING");
//        order.setCreatedAt(LocalDateTime.now());
//        order.setAddress(checkoutRequest.getAddress());
//        order.setPhoneNumber(checkoutRequest.getPhoneNumber());
//        order.setTotalAmount(checkoutRequest.getTotalAmount()); // Get total from frontend
//
//        List<OrderItem> orderItems = new ArrayList<>();
//        for (CartItem ci : cart.getItems()) {
//            OrderItem oi = new OrderItem();
//            oi.setProductId(ci.getProductId());
//            oi.setQuantity(ci.getQuantity());
//            oi.setPrice(0.0); // Price is irrelevant for your case
//            oi.setOrder(order);
//            orderItems.add(oi);
//        }
//        order.setItems(orderItems);
//
//        Order savedOrder = orderRepository.save(order);
//
//        cart.getItems().clear();
//        cartRepository.save(cart);
//
//        return savedOrder;
//    }
//
//    @Override
//    public Order getOrderById(Long orderId, Long userId) {
//        Order order = orderRepository.findById(orderId)
//            .orElseThrow(() -> new RuntimeException("Order not found"));
//        if (!order.getUserId().equals(userId))
//            throw new RuntimeException("Unauthorized access");
//        return order;
//    }
//    
//    @Override
//    public List<Order> getOrdersById(Long userId) {
//        return orderRepository.findByUserId(userId);
//    }
//
//    @Override
//    public Order updateOrderStatus(Long orderId, OrderStatus status) {
//        Order order = orderRepository.findById(orderId)
//            .orElseThrow(() -> new RuntimeException("Order not found"));
//        order.setStatus(status.name());
//        return orderRepository.save(order);
//    }
//
//    @Override
//    public Order cancelOrder(Long orderId, Long userId) {
//        Order order = getOrderById(orderId, userId);
//        if (order.getStatus().equals(OrderStatus.DELIVERED.name()))
//            throw new RuntimeException("Cannot cancel delivered order");
//        order.setStatus(OrderStatus.CANCELLED.name());
//        return orderRepository.save(order);
//    }
//
//    @Override
//    public void deleteOrder(Long orderId, Long userId) {
//        Order order = getOrderById(orderId, userId);
//        orderRepository.delete(order);
//    }
//}
package com.onlineshop.order.service.implementation;

import com.onlineshop.order.dto.OrderItemDto;
import com.onlineshop.order.constant.OrderStatus;
import com.onlineshop.order.dto.CheckoutRequest;
import com.onlineshop.order.event.OrderPlaceEvent;
import com.onlineshop.order.kafka.OrderProducer;
import com.onlineshop.order.model.*;
import com.onlineshop.order.repository.CartRepository;
import com.onlineshop.order.repository.OrderRepository;
import com.onlineshop.order.service.OrderService;

import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final OrderProducer orderProducer;

    public OrderServiceImpl(OrderRepository orderRepository,
            CartRepository cartRepository,
            OrderProducer orderProducer) {
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.orderProducer = orderProducer;
    }

    @Override
    @Transactional
    public Order placeOrder(Long userId, CheckoutRequest checkoutRequest) {

        Order order = new Order();
        order.setUserId(userId);
        order.setStatus(OrderStatus.PENDING.name());
        order.setPaymentStatus("PENDING");
        order.setCreatedAt(LocalDateTime.now());
        order.setAddress(checkoutRequest.getAddress());
        order.setPhoneNumber(checkoutRequest.getPhoneNumber());
        order.setTotalAmount(checkoutRequest.getTotalAmount());

        List<OrderItem> orderItems = new ArrayList<>();

        // 🔥 NEW: Check if items are provided in the request
        if (checkoutRequest.getItems() != null && !checkoutRequest.getItems().isEmpty()) {
            for (OrderItemDto itemDto : checkoutRequest.getItems()) {
                OrderItem oi = new OrderItem();
                oi.setProductId(itemDto.getProductId());
                oi.setQuantity(itemDto.getQuantity());
                oi.setPrice(itemDto.getPrice() != null ? itemDto.getPrice() : 0.0);
                oi.setOrder(order);
                orderItems.add(oi);
            }
        } else {
            // Fallback to database cart
            Cart cart = cartRepository.findByUserId(userId);
            if (cart == null || cart.getItems().isEmpty()) {
                throw new RuntimeException("Cart is empty (no items in request or database)");
            }
            for (CartItem ci : cart.getItems()) {
                OrderItem oi = new OrderItem();
                oi.setProductId(ci.getProductId());
                oi.setQuantity(ci.getQuantity());
                oi.setPrice(0.0);
                oi.setOrder(order);
                orderItems.add(oi);
            }
            cart.getItems().clear();
            cartRepository.save(cart);
        }

        order.setItems(orderItems);

        // Save Order
        Order savedOrder = orderRepository.save(order);

        // 🔥 SEND EVENT TO KAFKA
        OrderPlaceEvent event = new OrderPlaceEvent(
                savedOrder.getOrderId(),
                userId,
                savedOrder.getTotalAmount(),
                LocalDateTime.now());

        orderProducer.sendOrderEvent(event);

        return savedOrder;
    }

    @Override
    public Order getOrderById(Long orderId, Long userId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized access");
        }

        return order;
    }

    @Override
    public List<Order> getOrdersById(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    public Order updateOrderStatus(Long orderId, OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus(status.name());
        return orderRepository.save(order);
    }

    @Override
    public Order cancelOrder(Long orderId, Long userId) {
        Order order = getOrderById(orderId, userId);

        if (order.getStatus().equals(OrderStatus.DELIVERED.name())) {
            throw new RuntimeException("Cannot cancel delivered order");
        }

        order.setStatus(OrderStatus.CANCELLED.name());
        return orderRepository.save(order);
    }

    @Override
    public void deleteOrder(Long orderId, Long userId) {
        Order order = getOrderById(orderId, userId);
        orderRepository.delete(order);
    }
}
