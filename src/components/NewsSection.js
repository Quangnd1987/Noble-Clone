// src/components/NewsSection.js

import React, { useRef, useEffect, useState } from 'react';
import './NewsSection.css';

const newsItems = [
  {
    image: 'news-1.jpg',
    date: '19.09.2025',
    alt: 'Sunshine Group lần đầu livestream dự án',
    description: 'Sunshine Group lần đầu livestream dự án bất động sản cao cấp tại TP.HCM vào ngày 19.9'
  },
  {
    image: '/news-1.jpg',
    date: '16.09.2025',
    alt: 'Gần 1.400 “chiến binh” ra quân tại lễ kick-off',
    description: 'Gần 1.400 “chiến binh” ra quân tại lễ kick-off Noble Palace Tay Thang Long'
  },
  {
    image: '/news-1.jpg',
    date: '10.09.2025',
    alt: 'Cận cảnh “căn hộ trong suốt”',
    description: 'Cận cảnh “căn hộ trong suốt” của Sunshine Le Grand'
  },
  // Thêm các tin tức khác vào đây
];

const NewsSection = () => {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(container.scrollLeft + container.clientWidth < container.scrollWidth);
    };

    container.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth / 2;
      container.scrollTo({
        left: direction === 'right' ? container.scrollLeft + scrollAmount : container.scrollLeft - scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="news-section">
      <div className="container">
        <h2 className="section-title-news">TIN TỨC &amp; SỰ KIỆN</h2>
        <div className="news-slider-wrapper">
          <div className="news-scroll-container" ref={scrollContainerRef}>
            <div className="news-items-wrapper">
              {newsItems.map((item, index) => (
                <div key={index} className="news-card-item">
                  <div className="news-image-box">
                    <img src={item.image} alt={item.alt} className="news-image" />
                    <span className="news-date">{item.date}</span>
                  </div>
                  <div className="news-info">
                    <span className="news-number">0{index + 1}</span>
                    <p className="news-description">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Nút điều hướng tùy chỉnh */}
          <div className="news-arrows-container">
            <button
              className={`news-arrow prev-arrow ${canScrollLeft ? '' : 'disabled'}`}
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
            >
              &larr;
            </button>
            <button
              className={`news-arrow next-arrow ${canScrollRight ? '' : 'disabled'}`}
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
            >
              &rarr;
            </button>
          </div>
        </div>
        <div className="view-more-btn-container">
          <a href="#" className="view-more-btn">Xem tất cả</a>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;