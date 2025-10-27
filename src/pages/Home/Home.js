import React from 'react';
import Hero from '../../components/Hero/Hero';
import ProductCard from '../../components/ProductCard/ProductCard';
import Category from '../../components/Category/Category';
import { products, categories } from '../../data/products';
import './Home.css';

const Home = () => {
  const featuredProducts = products.filter(product => product.featured);
  const newArrivals = products.slice(0, 4);

  return (
    <div className="home">
      <Hero />
      
      {/* Categories Section */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Discover our curated collections</p>
          </div>
          <div className="categories-grid grid grid-4">
            {categories.map((category, index) => (
              <div key={category.id} className="stagger-item">
                <Category category={category} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Handpicked items just for you</p>
          </div>
          <div className="products-grid grid grid-4">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className="stagger-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* New Arrivals */}
      <section className="section new-arrivals-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">Fresh styles just landed</p>
          </div>
          <div className="products-grid grid grid-4">
            {newArrivals.map((product, index) => (
              <div key={product.id} className="stagger-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          <div className="section-actions">
            <button className="btn btn-primary">View All Products</button>
          </div>
        </div>
      </section>
      
      {/* Promo Banner */}
      <section className="section promo-section">
        <div className="container">
          <div className="promo-banner">
            <div className="promo-content">
              <h2 className="promo-title">Summer Sale</h2>
              <p className="promo-subtitle">Up to 50% off on selected items</p>
              <p className="promo-description">
                Don't miss this opportunity to refresh your wardrobe with our premium collection at unbeatable prices.
              </p>
              <button className="btn btn-accent promo-btn">
                Shop the Sale
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" 
                    stroke="currentColor" strokeWidth="2" 
                    strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div className="promo-image">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop" 
                alt="Summer Sale"
                className="promo-img"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="features-grid grid grid-3">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" 
                    stroke="var(--primary)" strokeWidth="2"/>
                  <path d="M16 21V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H10C9.46957 3 8.96086 3.21071 8.58579 3.58579C8.21071 3.96086 8 4.46957 8 5V21" 
                    stroke="var(--primary)" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="feature-title">Free Shipping</h3>
              <p className="feature-description">
                Free shipping on all orders over $100. Fast delivery to your doorstep.
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" 
                    stroke="var(--primary)" strokeWidth="2"/>
                  <path d="M19.4 15C19.2669 15.3015 19.134 15.603 19.0009 15.9045C18.513 16.8045 18.0195 17.7015 17.5316 18.6015C17.1501 19.299 16.7685 20 16.387 20.697C15.8175 21.753 14.9145 22.5 13.7955 22.5H10.2045C9.0855 22.5 8.1825 21.753 7.613 20.697C7.2315 20 6.85 19.299 6.46845 18.6015C5.9805 17.7015 5.487 16.8045 5.0001 15.9045C4.86705 15.603 4.7331 15.3015 4.60005 15C4.41155 14.5605 4.5 14.0385 4.845 13.695L6.105 12.435C6.396 12.144 6.6 11.769 6.6945 11.358L7.0995 9.5445C7.2705 8.8035 7.935 8.286 8.6955 8.286C9.3555 8.286 9.9735 8.6775 10.239 9.294L10.8195 10.659C11.0385 11.1555 11.5155 11.4825 12.054 11.4825C12.5925 11.4825 13.0695 11.1555 13.2885 10.659L13.869 9.294C14.1345 8.6775 14.7525 8.286 15.4125 8.286C16.173 8.286 16.8375 8.8035 17.0085 9.5445L17.4135 11.358C17.508 11.769 17.712 12.144 18.003 12.435L19.263 13.695C19.608 14.0385 19.6965 14.5605 19.508 15Z" 
                    stroke="var(--primary)" strokeWidth="2"/>
                </svg>
              </div>
              <h3 className="feature-title">Quality Guarantee</h3>
              <p className="feature-description">
                30-day money-back guarantee on all products. Your satisfaction is our priority.
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
                    stroke="var(--primary)" strokeWidth="2"/>
                  <path d="M9.5 12.5L11.5 14.5L15.5 10.5" 
                    stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="feature-title">Secure Payment</h3>
              <p className="feature-description">
                Your payments are safe with us. We use industry-standard encryption technology.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;