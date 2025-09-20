// src/components/PhilosophySection.js

import React from 'react';
import './PhilosophySection.css';

const philosophyItems = [
  {
    icon: '/icon-1.png', // Thay bằng đường dẫn ảnh thật của bạn
    title: 'KHÔNG THỎA HIỆP VỚI NHỮNG SỰ THÔNG THƯỜNG',
    alt: 'Không thỏa hiệp với những sự thông thường'
  },
  {
    icon: '/icon-2.png',
    title: 'BỀN BỈ KIÊN ĐỊNH VỚI NHỮNG NỀN TẢNG CỐT LÕI',
    alt: 'Bền bỉ kiên định với những nền tảng cốt lõi'
  },
  {
    icon: '/icon-3.png',
    title: 'MỞ LỐI KHÁC BIỆT ĐỂ ĐỊNH VỊ TẦM VÓC THƯƠNG HIỆU',
    alt: 'Mở lối khác biệt để định vị tầm vóc thương hiệu'
  },
];

const PhilosophySection = () => {
  return (
    <section className="philosophy-section">
      <div className="container">
        <h2 className="philosophy-title">
          TRIẾT LÝ PHÁT TRIỂN SẢN PHẨM
        </h2>
        <h3 className="philosophy-subtitle">
          <span className="highlight-text">GIÁ TRỊ THỰC</span>
        </h3>
        <p className="philosophy-description">
          DÀNH CHO NGƯỜI DÙNG CUỐI
        </p>

        <div className="philosophy-items-container">
          {philosophyItems.map((item, index) => (
            <div key={index} className="philosophy-item">
              <div className="icon-wrapper">
                <img src={item.icon} alt={item.alt} className="philosophy-icon" />
              </div>
              <p className="item-title">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;