import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, MapPin, Edit2, Save, X } from 'lucide-react';

const Profile = () => {
    const { user, login } = useAuth(); // We'll use login to 'refresh' user data in state if needed
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        address: user?.address || '',
    });
    const [message, setMessage] = useState({ type: '', content: '' });

    const handleUpdate = async (e) => {
        e.preventDefault();
        // Mock update logic or call API if available
        setMessage({ type: 'success', content: 'Profile updated successfully (Mock)' });
        setIsEditing(false);
    };

    return (
        <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="card animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                    <h2 style={{ margin: 0 }}>Your Profile</h2>
                    {!isEditing && (
                        <button className="btn btn-outline" onClick={() => setIsEditing(true)}>
                            <Edit2 size={18} /> Edit Profile
                        </button>
                    )}
                </div>

                {message.content && (
                    <div className={`alert alert-${message.type}`} style={{ marginBottom: '2rem' }}>
                        {message.content}
                    </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '150px',
                            height: '150px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--bg-secondary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 1.5rem',
                            border: '4px solid var(--primary-light)'
                        }}>
                            <User size={80} style={{ color: 'var(--primary)' }} />
                        </div>
                        <h3 style={{ marginBottom: '0.5rem' }}>{user?.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <Shield size={14} style={{ marginRight: '0.5rem' }} />
                            {user?.role}
                        </p>
                    </div>

                    <form onSubmit={handleUpdate}>
                        <div className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <User size={16} /> Full Name
                            </label>
                            <input
                                type="text"
                                className="form-input"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                disabled={!isEditing}
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Mail size={16} /> Email Address
                            </label>
                            <input
                                type="email"
                                className="form-input"
                                value={formData.email}
                                disabled={true} // Email usually not editable
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <MapPin size={16} /> Shipping Address
                            </label>
                            <textarea
                                className="form-input"
                                rows="3"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                disabled={!isEditing}
                            />
                        </div>

                        {isEditing && (
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                                    <Save size={18} /> Save Changes
                                </button>
                                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsEditing(false)}>
                                    <X size={18} /> Cancel
                                </button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
