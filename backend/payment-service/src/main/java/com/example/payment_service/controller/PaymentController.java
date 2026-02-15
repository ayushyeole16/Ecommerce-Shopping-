package com.example.payment_service.controller;

import com.example.payment_service.dto.*;
import com.example.payment_service.service.PaymentService;
import com.razorpay.RazorpayException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/initiate")
    public CreatePaymentResponse initiatePayment(
            @RequestBody CreatePaymentRequest request,
            @RequestHeader(value = "X-User-Id", required = false) String userIdHeader) throws RazorpayException {
        if (userIdHeader != null) {
            request.setUserId(Long.parseLong(userIdHeader));
        }
        return paymentService.createPayment(request);
    }

    @PostMapping("/verify")
    public String verifyPayment(
            @RequestBody VerifyPaymentRequest request) {
        return paymentService.verifyPayment(request);
    }
}
