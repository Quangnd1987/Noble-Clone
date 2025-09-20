// src/components/PartnersSection.js

import React from 'react';
import './PartnersSection.css';

const partners = [
  { logo: '/partner-1.png', alt: 'BWH Hotels' }, // Thay bằng đường dẫn logo thật của bạn
  { logo: '/partner-2.png', alt: 'Gessi' },
  { logo: '/partner-3.png', alt: 'S-Decoro' },
  // Thêm các logo đối tác khác vào đây
];

const PartnersSection = () => {
  return (
    <section className="partners-section">
      <div className="container">
        <h2 className="partners-title">
          ĐỐI TÁC <span className="highlight-text">CHIẾN LƯỢC</span>
        </h2>
        <div className="partners-logos-container">
          {partners.map((partner, index) => (
            <div key={index} className="partner-logo-wrapper">
              <img src={partner.logo} alt={partner.alt} className="partner-logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;