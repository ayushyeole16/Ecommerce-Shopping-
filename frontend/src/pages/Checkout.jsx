import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI, paymentAPI } from '../services/api';

const RAZORPAY_KEY_ID = 'rzp_test_SEQHT7tqw33nRK';

const Checkout = () => {
    const { cart, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [formData, setFormData] = useState({
        address: '',
        city: '',
        zipCode: '',
        phone: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePayment = (orderId, razorpayOrderId, amount) => {
        return new Promise((resolve, reject) => {
            const options = {
                key: RAZORPAY_KEY_ID,
                amount: amount * 100,
                currency: 'INR',
                name: 'Seed Store',
                description: 'Order Payment',
                order_id: razorpayOrderId,
                handler: async (response) => {
                    try {
                        setLoading(true);
                        await paymentAPI.verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            signature: response.razorpay_signature
                        });
                        resolve(response);
                    } catch (err) {
                        reject(err);
                    }
                },
                prefill: {
                    name: user?.name || '',
                    email: user?.email || '',
                    contact: formData.phone || '',
                },
                theme: {
                    color: '#667eea',
                },
                modal: {
                    ondismiss: () => {
                        reject(new Error('Payment cancelled by user'));
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Create order
            const orderData = {
                address: `${formData.address}, ${formData.city}, ${formData.zipCode}`,
                phoneNumber: formData.phone,
                totalAmount: getCartTotal(),
                items: cart.map(item => ({
                    productId: item.id,
                    quantity: item.quantity,
                    price: item.price
                }))
            };

            const orderResponse = await orderAPI.createOrder(orderData);
            const orderId = orderResponse.data.orderId;

            // 2. Initiate payment on backend to get Razorpay Order ID
            const paymentResponse = await paymentAPI.initiatePayment({
                orderId: orderId,
                amount: getCartTotal(),
            });

            const { razorpayOrderId } = paymentResponse.data;

            // 3. Open Razorpay Modal and wait for verification
            await handlePayment(orderId, razorpayOrderId, getCartTotal());

            // 4. Success!
            setOrderPlaced(true);
            clearCart();

            setTimeout(() => {
                navigate('/orders');
            }, 3000);
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Payment/Order failed: ' + (error.response?.data?.message || error.message || 'Please try again.'));
        } finally {
            setLoading(false);
        }
    };

    if (orderPlaced) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
                    <CheckCircle size={64} style={{ color: 'var(--success)', margin: '0 auto 1rem' }} />
                    <h2>Order Placed Successfully!</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
                        Thank you for your purchase. You will be redirected to your orders page.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <h1>Checkout</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Complete your purchase</p>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Shipping Information</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Address</label>
                            <input
                                type="text"
                                name="address"
                                className="form-input"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    className="form-input"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">ZIP Code</label>
                                <input
                                    type="text"
                                    name="zipCode"
                                    className="form-input"
                                    value={formData.zipCode}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                className="form-input"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                            <CreditCard size={18} />
                            {loading ? 'Processing...' : 'Pay & Place Order'}
                        </button>
                    </form>
                </div>

                <div>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                        {cart.map((item) => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>
                                    {item.name} x {item.quantity}
                                </span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1rem 0' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700' }}>
                            <span>Total</span>
                            <span style={{ color: 'var(--primary)' }}>${getCartTotal().toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
