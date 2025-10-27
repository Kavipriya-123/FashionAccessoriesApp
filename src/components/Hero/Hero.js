import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title stagger-item">
              Elevate Your Style with 
              <span className="gradient-text"> Premium Fashion</span>
            </h1>
            <p className="hero-description stagger-item">
              Discover the latest trends in fashion and accessories. 
              Curated collections that blend style, comfort, and quality 
              for the modern individual.
            </p>
            <div className="hero-actions stagger-item">
              <Link to="/products" className="btn btn-primary hero-btn">
                Shop Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" 
                    stroke="currentColor" strokeWidth="2" 
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/products" className="btn btn-secondary hero-btn">
                Explore Collections
              </Link>
            </div>
            <div className="hero-stats stagger-item">
              <div className="stat">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Premium Products</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Brand Partners</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-container">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop" 
                alt="Fashion Collection"
                className="hero-image"
              />
              <div className="floating-card card-1">
                <img 
                  src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&h=150&fit=crop" 
                  alt="Sneakers"
                  className="floating-image"
                />
                <div className="floating-text">
                  <div className="floating-title">New Sneakers</div>
                  <div className="floating-price">$89.99</div>
                </div>
              </div>
              <div className="floating-card card-2">
                <img 
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&h=150&fit=crop" 
                  alt="Watch"
                  className="floating-image"
                />
                <div className="floating-text">
                  <div className="floating-title">Luxury Watch</div>
                  <div className="floating-price">$149.99</div>
                </div>
              </div>
              <div className="floating-card card-3">
                <img 
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&h=150&fit=crop" 
                  alt="Handbag"
                  className="floating-image"
                />
                <div className="floating-text">
                  <div className="floating-title">Designer Bag</div>
                  <div className="floating-price">$299.99</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;