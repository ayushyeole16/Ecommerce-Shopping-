import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutGrid, Package, ShoppingBag, Users, Activity, ExternalLink, Settings } from 'lucide-react';

const Admin = () => {
    const { user } = useAuth();

    const stats = [
        { label: 'Total Products', value: '124', icon: Package, color: '#6366f1' },
        { label: 'Active Orders', value: '45', icon: ShoppingBag, color: '#10b981' },
        { label: 'Total Users', value: '1,250', icon: Users, color: '#8b5cf6' },
        { label: 'System Health', value: '100%', icon: Activity, color: '#ef4444' },
    ];

    const services = [
        { name: 'Gateway', port: '8080', status: 'Healthy' },
        { name: 'User Service', port: '8000', status: 'Healthy' },
        { name: 'Product Service', port: '8083', status: 'Healthy' },
        { name: 'Order Service', port: '8082', status: 'Healthy' },
        { name: 'Payment Service', port: '8084', status: 'Healthy' },
        { name: 'Notification Service', port: '8085', status: 'Healthy' },
    ];

    if (user?.role !== 'ADMIN') {
        return (
            <div className="container" style={{ paddingTop: '10rem', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--danger)' }}>Access Denied</h1>
                <p>You do not have permission to view this page.</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ marginBottom: '0.5rem' }}>Admin Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Welcome back, {user?.name}. Here's what's happening today.</p>
            </div>

            <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
                {stats.map((stat, idx) => (
                    <div key={idx} className="card animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{
                                padding: '0.75rem',
                                borderRadius: '12px',
                                backgroundColor: `${stat.color}20`,
                                color: stat.color
                            }}>
                                <stat.icon size={24} />
                            </div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{stat.label}</span>
                        </div>
                        <div style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0 }}>System Services</h3>
                        <button className="btn btn-sm btn-outline">
                            <Settings size={16} /> Manage
                        </button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary)', fontWeight: 500 }}>Service Name</th>
                                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary)', fontWeight: 500 }}>Port</th>
                                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary)', fontWeight: 500 }}>Status</th>
                                    <th style={{ padding: '1rem 0', color: 'var(--text-secondary)', fontWeight: 500 }}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {services.map((service, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem 0', fontWeight: 600 }}>{service.name}</td>
                                        <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{service.port}</td>
                                        <td style={{ padding: '1rem 0' }}>
                                            <span className="badge badge-success">Online</span>
                                        </td>
                                        <td style={{ padding: '1rem 0' }}>
                                            <a href="#" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                                                Logs <ExternalLink size={14} />
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Quick Actions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                            <Package size={18} /> Add New Product
                        </button>
                        <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                            <ShoppingBag size={18} /> View All Orders
                        </button>
                        <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                            <Users size={18} /> Manage Users
                        </button>
                    </div>

                    <div style={{ marginTop: '2.5rem', padding: '1.5rem', borderRadius: '12px', background: 'var(--bg-secondary)', borderLeft: '4px solid var(--warning)' }}>
                        <h4 style={{ marginBottom: '0.5rem', color: 'var(--warning)' }}>System Alert</h4>
                        <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Database maintenance scheduled for Sunday at 02:00 AM UTC. Please notify users.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
