// src/components/Header.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>👔 Fashion AR</h1>
          </Link>
          
          <nav className="nav">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/try-on">Virtual Try-On</Link>
            <Link to="/about">About</Link>
          </nav>
          
          <div className="header-actions">
            <button className="icon-btn">
              🔍
            </button>
            <button className="icon-btn">
              🛒 <span className="badge">0</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
