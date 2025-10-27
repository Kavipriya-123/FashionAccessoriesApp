import React from 'react';
import './Category.css';

const Category = ({ category }) => {
  return (
    <div className="category-card hover-lift">
      <div className="category-image-container">
        <img 
          src={category.image} 
          alt={category.name}
          className="category-image"
        />
        <div className="category-overlay">
          <h3 className="category-name">{category.name}</h3>
          <p className="category-count">{category.count} items</p>
          <button className="btn btn-secondary category-btn">
            Explore
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" 
                stroke="currentColor" strokeWidth="2" 
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Category;