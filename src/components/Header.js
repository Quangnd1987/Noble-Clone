// src/components/Header.js

import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ({ onMenuClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="left-controls">
        <a href="/" className="logo">
          {/* Sử dụng logo Noble hoàn chỉnh */}
          <img src="/" alt="Noble Logo" className="logo-full-img" />
        </a>
      </div>

      <div className="right-controls">
        <div className="lang-switcher">
          <img src="/flag-vn.png" alt="Vietnam" className="flag-icon" />
          <img src="/flag-en.png" alt="English" className="flag-icon" />
        </div>
        <button className="hamburger-menu" onClick={onMenuClick}>
          <img src="/menu-icon.svg" alt="Menu" />
        </button>
      </div>
    </header>
  );
};

export default Header;