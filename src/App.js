// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import './App.css';
import VirtualTryOn from './pages/VirtualTryOn';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/try-on" element={<VirtualTryOn />} />
          {/* Add more routes later */}
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>👔 Fashion AR</h3>
            <p>Experience the future of online shopping with AR technology</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#instagram">📷 Instagram</a>
              <a href="#twitter">🐦 Twitter</a>
              <a href="#facebook">👍 Facebook</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Fashion AR E-Commerce. Built with React & Firebase.</p>
          <p className="pwa-indicator">⚡ PWA Enabled | 🥽 AR Ready</p>
        </div>
      </div>
    </footer>
  );
}

export default App;
