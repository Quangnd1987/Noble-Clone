// src/components/MagazineSection.js

import React from 'react';
import './MagazineSection.css'; // File CSS riêng cho phần này

const MagazineSection = () => {
  return (
    <section className="magazine-section">
      <div className="vertical-text">
        <span className="rotated-text">NOBLE</span>
        <h3 className="section-title-magazine"></h3>
      </div>
      <div className="magazine-content">
        <div className="magazine-images">
          {/* Ảnh bìa tạp chí */}
          <img src="/magazine-page.png" alt="Noble Magazine Cover" className="cover-image" />
          {/* Ảnh bên trong tạp chí */}
        </div>
        <div className="magazine-text">
          <div className="title-section">
            <h4 className="magazine-name">NOBLE CRYSTAL</h4>
            <h4 className="magazine-name">LIVING</h4>
          </div>
          <p className="magazine-description">
            Tựa như một cuốn guidebook toàn tập về cuộc sống thượng lưu, và nội dung được chắt lọc kỹ lưỡng, tạp chí Noble Crystal Living mang đến cho độc giả những thông tin chi tiết nhất về xu hướng sống và hưởng thụ của giới tinh hoa toàn cầu, thông qua những "tất tần tật" của phiên bản giới hạn đầu tiên - Noble Crystal Tay Ho.
          </p>
          <div className="magazine-controls">
            <button className="magazine-arrow">&#8592;</button>
            <button className="magazine-arrow">&#8594;</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MagazineSection;