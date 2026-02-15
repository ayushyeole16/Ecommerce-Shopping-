package com.example.payment_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;
 
@FeignClient(name = "order-service", url = "http://localhost:8010")
public interface OrderClient {
 
    @PutMapping("/api/orders/{orderId}/status")
    void updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status
    );
    
    @GetMapping("/{orderId}")
    void getOrderStatus(@PathVariable Long orderId);
    
    
    
}
 