package com.onlineshop.order.controller;

import com.onlineshop.order.constant.OrderStatus;
import com.onlineshop.order.dto.CheckoutRequest;
import com.onlineshop.order.dto.OrderResponse;
import com.onlineshop.order.model.Order;
import com.onlineshop.order.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired; // Import for @Autowired
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    // Inject the service
    @Autowired
    private OrderService orderService;

    private Long getUserIdFromHeader(@RequestHeader("X-User-Id") String userIdHeader) {
        try {
            return Long.parseLong(userIdHeader);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    @PostMapping("/place")
    public ResponseEntity<OrderResponse> placeOrder(@RequestBody CheckoutRequest checkoutRequest,
                                                    @RequestHeader("X-User-Id") String userIdHeader) {
        Long userId = getUserIdFromHeader(userIdHeader);
        if (userId == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        Order order = orderService.placeOrder(userId, checkoutRequest);
        return new ResponseEntity<>(new OrderResponse(order), HttpStatus.CREATED);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getOrder(@PathVariable Long orderId,
                                                  @RequestHeader("X-User-Id") String userIdHeader) {
        Long userId = getUserIdFromHeader(userIdHeader);
        if (userId == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        Order order = orderService.getOrderById(orderId, userId);
        return ResponseEntity.ok(new OrderResponse(order));
    }

    @GetMapping("/user")
    public ResponseEntity<List<OrderResponse>> getOrdersByUser(@RequestHeader("X-User-Id") String userIdHeader) {
        Long userId = getUserIdFromHeader(userIdHeader);
        if (userId == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        List<Order> orders = orderService.getOrdersById(userId);
        List<OrderResponse> responses = orders.stream()
                .map(OrderResponse::new)
                .toList();
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponse> updateOrderStatus(@PathVariable Long orderId,
                                                           @RequestParam String status) {
        try {
            OrderStatus orderStatus = OrderStatus.valueOf(status.toUpperCase());
            Order updatedOrder = orderService.updateOrderStatus(orderId, orderStatus);
            return ResponseEntity.ok(new OrderResponse(updatedOrder));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<Void> cancelOrder(@PathVariable Long orderId,
                                            @RequestHeader("X-User-Id") String userIdHeader) {
        Long userId = getUserIdFromHeader(userIdHeader);
        if (userId == null)
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();

        orderService.cancelOrder(orderId, userId);
        return ResponseEntity.ok().build();
    }
}