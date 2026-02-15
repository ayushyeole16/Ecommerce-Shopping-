import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package, CreditCard, Bell, ArrowRight } from 'lucide-react';

const Home = () => {
    const features = [
        { icon: <ShoppingBag size={32} />, title: 'Wide Selection', description: 'Browse thousands of products' },
        { icon: <Package size={32} />, title: 'Fast Delivery', description: 'Quick and secure delivery' },
        { icon: <CreditCard size={32} />, title: 'Secure Payments', description: 'Bank-grade security' },
        { icon: <Bell size={32} />, title: 'Order Tracking', description: 'Real-time notifications' },
    ];

    return (
        <div>
            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
                <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Welcome to Seed Store</h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Your one-stop shop for premium products
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/products"><button className="btn btn-primary">Start Shopping <ArrowRight size={20} /></button></Link>
                        <Link to="/register"><button className="btn btn-secondary">Create Account</button></Link>
                    </div>
                </div>
            </div>

            <div className="container" style={{ paddingBottom: '4rem' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '3rem' }}>Why Choose Us?</h2>
                <div className="grid grid-4">
                    {features.map((f, i) => (
                        <div key={i} className="card" style={{ textAlign: 'center' }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{f.icon}</div>
                            <h3 style={{ marginBottom: '0.75rem' }}>{f.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
