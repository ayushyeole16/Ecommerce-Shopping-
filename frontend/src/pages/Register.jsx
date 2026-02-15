import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Register = () => {
    const [accountType, setAccountType] = useState('user'); // 'user' or 'admin'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        address: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);

        try {
            let result;
            if (accountType === 'admin') {
                // Register as admin
                await api.post('/users/register-admin', {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    address: formData.address || 'Admin Office',
                });
                alert('Admin account created successfully! Please login.');
                navigate('/login');
            } else {
                // Register as regular user
                result = await register({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    address: formData.address || 'Not provided',
                });

                if (result.success) {
                    alert('Account created successfully! Please login.');
                    navigate('/login');
                } else {
                    console.error("Registration validation failed:", result.error);
                    setError(result.error);
                }
            }
        } catch (err) {
            console.error("Registration Error:", err);
            const errorMessage = err.response?.data?.message || err.response?.data || 'Registration failed. Please check your connection and try again.';
            setError(errorMessage);
            alert("Registration Failed: " + errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div className="card">
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: accountType === 'admin'
                                ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                                : 'linear-gradient(135deg, var(--primary), var(--secondary))',
                            borderRadius: '20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1rem',
                            transition: 'all 0.3s ease',
                        }}>
                            {accountType === 'admin' ? <Shield size={40} color="white" /> : <UserPlus size={40} color="white" />}
                        </div>
                        <h2>Create Account</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Join Seed Store today</p>
                    </div>

                    {/* Account Type Selector */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '1rem',
                        marginBottom: '2rem'
                    }}>
                        <button
                            type="button"
                            onClick={() => setAccountType('user')}
                            className={accountType === 'user' ? 'btn btn-primary' : 'btn btn-secondary'}
                            style={{
                                width: '100%',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            <UserPlus size={18} />
                            User Account
                        </button>
                        <button
                            type="button"
                            onClick={() => setAccountType('admin')}
                            className={accountType === 'admin' ? 'btn btn-danger' : 'btn btn-secondary'}
                            style={{
                                width: '100%',
                                transition: 'all 0.3s ease',
                            }}
                        >
                            <Shield size={18} />
                            Admin Account
                        </button>
                    </div>

                    {error && (
                        <div className="alert alert-error" style={{ marginBottom: '1.5rem' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Full Name *</label>
                            <input
                                type="text"
                                name="name"
                                className="form-input"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                autoComplete="name"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address *</label>
                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                required
                                autoComplete="email"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password *</label>
                            <input
                                type="password"
                                name="password"
                                className="form-input"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a strong password"
                                required
                                minLength="6"
                                autoComplete="new-password"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Confirm Password *</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                className="form-input"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Re-enter your password"
                                required
                                autoComplete="new-password"
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Address (Optional)</label>
                            <input
                                type="text"
                                name="address"
                                className="form-input"
                                value={formData.address}
                                onChange={handleChange}
                                placeholder="Your address"
                                autoComplete="street-address"
                            />
                        </div>

                        <button
                            type="submit"
                            className={accountType === 'admin' ? 'btn btn-danger' : 'btn btn-primary'}
                            style={{ width: '100%', marginTop: '1rem' }}
                            disabled={loading}
                        >
                            {accountType === 'admin' ? <Shield size={18} /> : <UserPlus size={18} />}
                            {loading ? 'Creating Account...' : `Register as ${accountType === 'admin' ? 'Admin' : 'User'}`}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>Login here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
