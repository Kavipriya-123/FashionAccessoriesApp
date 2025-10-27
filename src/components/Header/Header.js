import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMobileDetection } from '../../hooks/useMobileDetection';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMobileDetection();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-text">ChutNee</span>
          </Link>

          {/* Desktop Navigation */}
          {!isMobile && (
            <nav className="desktop-nav">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/products" className="nav-link">Products</Link>
              <Link to="/products" className="nav-link">Categories</Link>
              <Link to="/products" className="nav-link">New Arrivals</Link>
            </nav>
          )}

          {/* Right Section */}
          <div className="header-actions">
            <button className="icon-btn search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" 
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button className="icon-btn cart-btn" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.2 16.5H17M17 13V16.5M9 19.5C9 20.328 8.328 21 7.5 21C6.672 21 6 20.328 6 19.5C6 18.672 6.672 18 7.5 18C8.328 18 9 18.672 9 19.5ZM18 19.5C18 20.328 17.328 21 16.5 21C15.672 21 15 20.328 15 19.5C15 18.672 15.672 18 16.5 18C17.328 18 18 18.672 18 19.5Z" 
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="cart-badge">3</span>
            </button>

            {/* Mobile Menu Button */}
            {isMobile && (
              <button 
                className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobile && isMenuOpen && (
          <nav className="mobile-nav">
            <Link to="/" className="mobile-nav-link" onClick={toggleMenu}>Home</Link>
            <Link to="/products" className="mobile-nav-link" onClick={toggleMenu}>Products</Link>
            <Link to="/products" className="mobile-nav-link" onClick={toggleMenu}>Categories</Link>
            <Link to="/products" className="mobile-nav-link" onClick={toggleMenu}>New Arrivals</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;