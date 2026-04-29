// src/pages/Home.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import ProductCard from '../components/ProductCard';
import './Home.css';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Experience Fashion in <span className="gradient-text">Augmented Reality</span>
            </h1>
            <p className="hero-subtitle">
              Try on clothes virtually before you buy. Shop smarter with AR technology.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                🛍️ Shop Now
              </Link>
              <button className="btn btn-secondary">
                📱 Try AR Demo
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="ar-mockup">
              📱
              <div className="ar-overlay">AR</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Shop With AR?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🥽</div>
              <h3>Virtual Try-On</h3>
              <p>See how clothes look on you before buying</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📏</div>
              <h3>Perfect Fit</h3>
              <p>AR helps you find the right size every time</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Less Returns</h3>
              <p>Make confident purchases, reduce returns by 40%</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <div className="pwa-badge">PWA</div>
              <h3>Fast & Offline</h3>
              <p>Works even with slow internet connection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/products" className="view-all">
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <p>No products yet. Add some products to get started!</p>
              <Link to="/admin" className="btn btn-primary">
                Add Products
              </Link>
            </div>
          ) : (
            <div className="products-grid">
              {products.slice(0, 6).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Experience AR Shopping?</h2>
            <p>Install our PWA for the best experience</p>
            <button className="btn btn-primary btn-large">
              📥 Install App
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
