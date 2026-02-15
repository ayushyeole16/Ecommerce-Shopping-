package com.onlineshop.order.service.implementation;

import com.onlineshop.order.model.Cart;
import com.onlineshop.order.model.CartItem;
import com.onlineshop.order.repository.CartRepository;
import com.onlineshop.order.service.CartService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

@Service
public class CartServiceImpl implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Override
    public Cart getCartByUserId(Long userId) {
        return cartRepository.findByUserId(userId);
    }

    @Override
    @Transactional
    public void addItemToCart(Long userId, Long productId, int quantity) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart == null) {
            cart = new Cart(userId);
            cart = cartRepository.save(cart);
        }

        List<CartItem> items = cart.getItems();
        CartItem itemToUpdate = null;
        for (CartItem item : items) {
            if (item.getProductId().equals(productId)) {
                itemToUpdate = item;
                break;
            }
        }

        if (itemToUpdate != null) {
            // If item exists, increment quantity
            itemToUpdate.setQuantity(itemToUpdate.getQuantity() + quantity);
        } else {
            // Else add new item
            CartItem newItem = new CartItem();
            newItem.setProductId(productId);
            newItem.setQuantity(quantity);
            newItem.setCart(cart);
            items.add(newItem);
        }

        cartRepository.save(cart);
    }

    @Override
    @Transactional
    public void updateItemQuantity(Long userId, Long productId, int newQuantity) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart != null) {
            for (CartItem item : cart.getItems()) {
                if (item.getProductId().equals(productId)) {
                    // Set exact quantity
                    item.setQuantity(newQuantity);
                    break;
                }
            }
            cartRepository.save(cart);
        }
    }

    @Override
    @Transactional
    public void removeItemFromCart(Long userId, Long productId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart != null) {
            Iterator<CartItem> iterator = cart.getItems().iterator();
            while (iterator.hasNext()) {
                CartItem item = iterator.next();
                if (item.getProductId().equals(productId)) {
                    iterator.remove();
                    break;
                }
            }
            cartRepository.save(cart);
        }
    }

    @Override
    @Transactional
    public void clearCart(Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart != null) {
            cart.getItems().clear();
            cartRepository.save(cart);
        }
    }

    @Override
    public List<CartItem> getCartItems(Long userId) {
        Cart cart = cartRepository.findByUserId(userId);
        if (cart != null) {
            return cart.getItems();
        }
        return new ArrayList<>();
    }
}