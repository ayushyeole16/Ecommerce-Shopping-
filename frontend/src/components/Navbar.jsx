import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Home, Package, LayoutGrid } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { getCartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="nav-content">
                    <Link to="/" className="logo">
                        Seed Store
                    </Link>

                    <ul className="nav-links">
                        <li>
                            <Link to="/">
                                <Home size={18} /> Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/products">
                                <Package size={18} /> Products
                            </Link>
                        </li>
                        {isAuthenticated && (
                            <>
                                {user?.role === 'ADMIN' && (
                                    <li>
                                        <Link to="/admin">
                                            <LayoutGrid size={18} /> Admin Dashboard
                                        </Link>
                                    </li>
                                )}
                                <li>
                                    <Link to="/orders">My Orders</Link>
                                </li>
                                <li style={{ position: 'relative' }}>
                                    <Link to="/cart">
                                        <ShoppingCart size={20} />
                                        {getCartCount() > 0 && (
                                            <span className="cart-badge">{getCartCount()}</span>
                                        )}
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/profile">
                                        <User size={18} /> {user?.name || 'Profile'}
                                    </Link>
                                </li>
                                <li>
                                    <button onClick={handleLogout} className="btn btn-sm btn-secondary">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </li>
                            </>
                        )}
                        {!isAuthenticated && (
                            <>
                                <li>
                                    <Link to="/login">
                                        <button className="btn btn-sm btn-secondary">Login</button>
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/register">
                                        <button className="btn btn-sm btn-primary">Register</button>
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
