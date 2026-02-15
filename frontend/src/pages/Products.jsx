import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const { addToCart } = useCart();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await productAPI.getAllProducts();
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            // Mock data for demo
            setProducts([
                { id: 1, name: 'Premium Headphones', price: 299.99, category: 'Electronics', image: '' },
                { id: 2, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: '' },
                { id: 3, name: 'Laptop Backpack', price: 49.99, category: 'Accessories', image: '' },
                { id: 4, name: 'Wireless Mouse', price: 29.99, category: 'Electronics', image: '' },
                { id: 5, name: 'USB-C Cable', price: 14.99, category: 'Accessories', image: '' },
                { id: 6, name: 'Phone Stand', price: 19.99, category: 'Accessories', image: '' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    return (
        <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1>Our Products</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    Discover amazing products at great prices
                </p>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <div style={{ position: 'relative', maxWidth: '500px' }}>
                    <Search
                        size={20}
                        style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}
                    />
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ paddingLeft: '3rem' }}
                    />
                </div>
            </div>

            <div className="grid grid-3">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="card product-card">
                        <div className="product-image" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }} />
                        <h3 className="product-title">{product.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                            {product.category}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span className="product-price">${product.price}</span>
                            <button onClick={() => handleAddToCart(product)} className="btn btn-primary btn-sm">
                                <ShoppingBag size={16} /> Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
                    No products found
                </div>
            )}
        </div>
    );
};

export default Products;
