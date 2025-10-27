import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-card hover-lift">
      <div className="product-image-container">
        {!imageLoaded && <div className="image-loading"></div>}
        <img
          src={product.image}
          alt={product.name}
          className={`product-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className="product-badges">
          {discount > 0 && (
            <span className="badge discount-badge">-{discount}%</span>
          )}
          {product.featured && (
            <span className="badge featured-badge">Featured</span>
          )}
        </div>
        <button 
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label={isLiked ? 'Remove from favorites' : 'Add to favorites'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'}>
            <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" 
              stroke="currentColor" strokeWidth="2" fill={isLiked ? 'currentColor' : 'none'}/>
          </svg>
        </button>
        <div className="product-actions">
          <button className="action-btn quick-view" aria-label="Quick view">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" 
                stroke="currentColor" strokeWidth="2"/>
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" 
                stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
          <button className="action-btn add-to-cart" aria-label="Add to cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.2 16.5H17M17 13V16.5M9 19.5C9 20.328 8.328 21 7.5 21C6.672 21 6 20.328 6 19.5C6 18.672 6.672 18 7.5 18C8.328 18 9 18.672 9 19.5ZM18 19.5C18 20.328 17.328 21 16.5 21C15.672 21 15 20.328 15 19.5C15 18.672 15.672 18 16.5 18C17.328 18 18 18.672 18 19.5Z" 
                stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                stroke="currentColor"
              >
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" 
                  strokeWidth={i < Math.floor(product.rating) ? "0" : "2"}/>
              </svg>
            ))}
          </div>
          <span className="rating-text">({product.reviews})</span>
        </div>
        <div className="product-pricing">
          <span className="current-price">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">${product.originalPrice}</span>
          )}
        </div>
        <div className="product-colors">
          {product.colors.map((color, index) => (
            <span
              key={index}
              className="color-dot"
              style={{ backgroundColor: color === 'white' ? '#f0f0f0' : color }}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;