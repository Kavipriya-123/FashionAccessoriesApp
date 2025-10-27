import React from 'react';
import './Loading.css';

const Loading = ({ type = 'spinner', size = 'medium' }) => {
  if (type === 'skeleton') {
    return (
      <div className="skeleton-loading">
        <div className="skeleton-item">
          <div className="skeleton-image"></div>
          <div className="skeleton-content">
            <div className="skeleton-line short"></div>
            <div className="skeleton-line medium"></div>
            <div className="skeleton-line long"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`loading-spinner ${size}`}>
      <div className="spinner"></div>
    </div>
  );
};

export default Loading;