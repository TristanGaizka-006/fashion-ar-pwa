// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img 
          src={product.image || 'https://via.placeholder.com/300x400?text=Product'} 
          alt={product.name}
        />
        {product.arEnabled && (
          <div className="ar-badge">
            📱 AR Available
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-footer">
          <span className="product-price">
            Rp {product.price?.toLocaleString('id-ID')}
          </span>
          <Link to={`/product/${product.id}`} className="view-btn">
            View Details
          </Link>
        </div>
      </div>
      
    </div>
  );
}

export default ProductCard;
