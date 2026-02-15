import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { orderAPI } from '../services/api';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await orderAPI.getMyOrders();
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
            // Mock data for demo
            setOrders([
                {
                    id: 1,
                    orderDate: '2024-02-10',
                    status: 'DELIVERED',
                    totalAmount: 349.98,
                    items: [
                        { productName: 'Premium Headphones', quantity: 1, price: 299.99 },
                        { productName: 'USB-C Cable', quantity: 1, price: 49.99 },
                    ],
                },
                {
                    id: 2,
                    orderDate: '2024-02-13',
                    status: 'PROCESSING',
                    totalAmount: 199.99,
                    items: [{ productName: 'Smart Watch', quantity: 1, price: 199.99 }],
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'DELIVERED':
                return <CheckCircle size={20} style={{ color: 'var(--success)' }} />;
            case 'PROCESSING':
                return <Clock size={20} style={{ color: 'var(--warning)' }} />;
            case 'CANCELLED':
                return <XCircle size={20} style={{ color: 'var(--danger)' }} />;
            default:
                return <Package size={20} />;
        }
    };

    const getStatusBadge = (status) => {
        const badgeClass = {
            DELIVERED: 'badge-success',
            PROCESSING: 'badge-warning',
            CANCELLED: 'badge-danger',
        }[status] || 'badge-primary';

        return <span className={`badge ${badgeClass}`}>{status}</span>;
    };

    if (loading) {
        return <div className="loading">Loading orders...</div>;
    }

    if (orders.length === 0) {
        return (
            <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
                <Package size={64} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }} />
                <h2>No orders yet</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Start shopping to see your orders here!</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <h1>My Orders</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Track and manage your orders
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {orders.map((order) => (
                    <div key={order.id} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    {getStatusIcon(order.status)}
                                    <h3>Order #{order.id}</h3>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                    Placed on {new Date(order.orderDate).toLocaleDateString()}
                                </p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                {getStatusBadge(order.status)}
                                <p style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '1.25rem', marginTop: '0.5rem' }}>
                                    ${order.totalAmount.toFixed(2)}
                                </p>
                            </div>
                        </div>

                        <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                            {order.items.map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        padding: '0.75rem 0',
                                        borderBottom: index < order.items.length - 1 ? '1px solid var(--border)' : 'none',
                                    }}
                                >
                                    <div>
                                        <p style={{ fontWeight: '500' }}>{item.productName}</p>
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Quantity: {item.quantity}</p>
                                    </div>
                                    <p style={{ fontWeight: '600' }}>${item.price.toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Orders;
