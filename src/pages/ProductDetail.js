// src/pages/ProductDetail.js - UPDATED WITH VIRTUAL TRY-ON LINK
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import '@google/model-viewer';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('default');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log('Product not found');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="product-detail-loading">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  // Default 3D model (sample dari Model-Viewer)
  const model3D = product.model3D || 'https://modelviewer.dev/shared-assets/models/Astronaut.glb';

  return (
    <div className="product-detail">
      <div className="container">
        <Link to="/" className="back-link">← Back to Home</Link>
        
        <div className="product-content">
          {/* Left: AR Viewer */}
          <div className="product-viewer">
            <div className="ar-viewer-container">
              <model-viewer
                src={model3D}
                alt={product.name}
                ar
                ar-modes="webxr scene-viewer quick-look"
                camera-controls
                auto-rotate
                shadow-intensity="1"
                style={{ width: '100%', height: '100%' }}
              >
                <button slot="ar-button" className="ar-button">
                  📱 View in Your Space (AR)
                </button>
                
                <div className="ar-instructions" slot="ar-instructions">
                  <p>Point your camera at a flat surface to place the product</p>
                </div>
              </model-viewer>
            </div>
            
            {product.arEnabled && (
              <div className="ar-features">
                <div className="ar-feature">
                  <span className="icon">🥽</span>
                  <span>AR Enabled</span>
                </div>
                <div className="ar-feature">
                  <span className="icon">📱</span>
                  <span>Works on Mobile & Desktop</span>
                </div>
                <div className="ar-feature">
                  <span className="icon">↻</span>
                  <span>Rotate & Scale</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="product-info-section">
            <div className="product-category">{product.category}</div>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-description">
              {product.description || 'Experience this product in augmented reality. Use the AR button to see how it looks in your space!'}
            </p>
            
            <div className="product-price">
              Rp {product.price?.toLocaleString('id-ID')}
            </div>

            {/* Size Selector */}
            <div className="product-option">
              <label>Size:</label>
              <div className="size-buttons">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="product-option">
              <label>Color:</label>
              <div className="color-buttons">
                <button 
                  className={`color-btn ${selectedColor === 'default' ? 'active' : ''}`}
                  style={{ background: '#667eea' }}
                  onClick={() => setSelectedColor('default')}
                ></button>
                <button 
                  className={`color-btn ${selectedColor === 'black' ? 'active' : ''}`}
                  style={{ background: '#000' }}
                  onClick={() => setSelectedColor('black')}
                ></button>
                <button 
                  className={`color-btn ${selectedColor === 'white' ? 'active' : ''}`}
                  style={{ background: '#fff', border: '2px solid #ddd' }}
                  onClick={() => setSelectedColor('white')}
                ></button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="product-actions">
              <button className="btn btn-primary btn-large">
                🛒 Add to Cart
              </button>
              
              {/* ✅ UPDATED: Button changed to Link */}
              {product.arEnabled && (
                <Link to="/try-on" className="btn btn-secondary btn-large">
                  🥽 Try Virtual Try-On
                </Link>
              )}
            </div>

            {/* Product Features */}
            <div className="product-features">
              <h3>Product Features</h3>
              <ul>
                <li>✓ Premium quality material</li>
                <li>✓ Available in multiple sizes</li>
                <li>✓ Free shipping over Rp 500,000</li>
                <li>✓ 30-day return policy</li>
                {product.arEnabled && <li>✓ AR Preview available</li>}
              </ul>
            </div>
          </div>
        </div>

        {/* AR Instructions Section */}
        {product.arEnabled && (
          <div className="ar-instructions-section">
            <h2>🥽 How to Use AR</h2>
            <div className="ar-steps">
              <div className="ar-step">
                <div className="step-number">1</div>
                <h4>Click "View in Your Space"</h4>
                <p>Tap the AR button above the 3D model</p>
              </div>
              <div className="ar-step">
                <div className="step-number">2</div>
                <h4>Allow Camera Access</h4>
                <p>Grant permission when prompted</p>
              </div>
              <div className="ar-step">
                <div className="step-number">3</div>
                <h4>Point at Flat Surface</h4>
                <p>Aim camera at floor or table</p>
              </div>
              <div className="ar-step">
                <div className="step-number">4</div>
                <h4>Place & Interact</h4>
                <p>Tap to place, pinch to scale, drag to move</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;