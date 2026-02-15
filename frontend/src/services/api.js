import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// User Service APIs
export const userAPI = {
    register: (userData) => api.post('/users/register', userData),
    login: (credentials) => api.post('/users/login', credentials),
    getProfile: () => api.get('/users/profile'),
    updateProfile: (userData) => api.put('/users/profile', userData),
};

// Product Service APIs
export const productAPI = {
    getAllProducts: () => api.get('/products'),
    getProductById: (id) => api.get(`/products/${id}`),
    searchProducts: (query) => api.get(`/products/search?q=${query}`),
    getProductsByCategory: (category) => api.get(`/products/category/${category}`),
};

// Order Service APIs
export const orderAPI = {
    createOrder: (orderData) => api.post('/orders/place', orderData),
    getMyOrders: () => api.get('/orders/user'),
    getOrderById: (id) => api.get(`/orders/${id}`),
    cancelOrder: (id) => api.post(`/orders/${id}/cancel`),
};

// Cart Service APIs
export const cartAPI = {
    getCart: () => api.get('/cart'),
    getCartItems: () => api.get('/cart/items'),
    addToCart: (productId, quantity) => api.post('/cart/add', { productId, quantity }),
    updateCartItem: (productId, quantity) => api.put('/cart/update', { productId, quantity }),
    removeFromCart: (productId) => api.delete(`/cart/remove?productId=${productId}`),
    clearCart: () => api.delete('/cart/clear'),
};

// Payment Service APIs
export const paymentAPI = {
    initiatePayment: (paymentData) => api.post('/payment/initiate', paymentData),
    verifyPayment: (verifyData) => api.post('/payment/verify', verifyData),
};

export default api;
