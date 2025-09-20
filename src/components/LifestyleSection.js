// src/components/LifestyleSection.js

import React, { useRef, useEffect, useState } from 'react';
import './LifestyleSection.css';

const lifestyleItems = [
  {
    image: '/noble-lifestyle-1.jpg', // Thay bằng đường dẫn ảnh thật của bạn
    alt: 'Nâng tầm chất sống TINH TẾ của những Chủ nhân TINH HOA'
  },
  {
    image: '/noble-lifestyle-2.jpg', // Thay bằng đường dẫn ảnh thật của bạn
    alt: 'TRIẾT LÝ PHÁT TRIỂN SẢN PHẨM GIÁ TRỊ THỰC'
  },
  {
    image: '/noble-lifestyle-3.jpg', // Thay bằng đường dẫn ảnh thật của bạn
    alt: 'E-MAGAZINE NOBLE CRYSTAL LIVING'
  },
  {
    image: '/noble-lifestyle-4.jpg', // Thay bằng đường dẫn ảnh thật của bạn
    alt: 'NOBLE APP Nền tảng công nghệ BĐS 4.0'
  },
  // Thêm các mục khác tương tự
];

const LifestyleSection = () => {
  const scrollContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const itemWidth = container.children[0].offsetWidth + 30; // 30px là gap
      const newIndex = Math.round(scrollLeft / itemWidth);
      setActiveIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToItem = (index) => {
    const container = scrollContainerRef.current;
    if (container) {
      const itemWidth = container.children[0].offsetWidth + 30;
      container.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="lifestyle-section">
      <div className="lifestyle-left-content">
        <h2 className="section-title-lifestyle">
          Nâng tầm chất sống <span className="highlight-text">TINH TẾ</span>
          <br />
          của những Chủ nhân <span className="highlight-text">TINH HOA</span>
        </h2>
        {/* Các chấm điều hướng */}
        <div className="lifestyle-dots">
          {lifestyleItems.map((_, index) => (
            <span
              key={index}
              className={`lifestyle-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => scrollToItem(index)}
            ></span>
          ))}
        </div>
      </div>
      <div className="lifestyle-scroll-container" ref={scrollContainerRef}>
        <div className="lifestyle-items-wrapper">
          {lifestyleItems.map((item, index) => (
            <div key={index} className="lifestyle-item">
              <img src={item.image} alt={item.alt} className="lifestyle-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LifestyleSection;