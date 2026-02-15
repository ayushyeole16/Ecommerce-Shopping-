import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <ShoppingCart size={64} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
                <h2>Your cart is empty</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Add some products to get started!
                </p>
                <button onClick={() => navigate('/products')} className="btn btn-primary">
                    Browse Products
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <h1>Shopping Cart</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                    {cart.map((item) => (
                        <div key={item.id} className="card" style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div
                                    style={{
                                        width: '100px',
                                        height: '100px',
                                        borderRadius: '12px',
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    }}
                                />
                                <div style={{ flex: 1 }}>
                                    <h3>{item.name}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.category}</p>
                                    <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.2rem', marginTop: '0.5rem' }}>
                                        ${item.price}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="btn btn-sm btn-secondary"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: '600' }}>{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="btn btn-sm btn-secondary"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} className="btn btn-sm btn-danger">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div className="card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                                <span>${getCartTotal().toFixed(2)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                                <span>Free</span>
                            </div>
                            <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1rem 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '700' }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--primary)' }}>${getCartTotal().toFixed(2)}</span>
                            </div>
                        </div>
                        <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                            Proceed to Checkout
                        </button>
                        <button onClick={clearCart} className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }}>
                            Clear Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
