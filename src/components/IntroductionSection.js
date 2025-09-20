// src/components/IntroductionSection.js

import React from 'react';
import './IntroductionSection.css';

const IntroductionSection = () => {
  return (
    <section className="introduction-section">
      <div className="container">
        <h2 className="main-heading">NHÀ PHÁT TRIỂN TIÊN PHONG</h2>
        <h1 className="sub-heading">DÒNG BẤT ĐỘNG SẢN XA XỈ PHẨM</h1>
        <p className="description">Cung ứng giải pháp nhà ở ưu việt nhất</p>

        <div className="video-container">
          <video className="video-background" playsInline autoPlay loop muted>
            <source src="https://noble.vn/wp-content/uploads/2024/08/WEB-NOBLE.mp4" type="video/mp4" />
          </video>
          <button className="play-button">Xem video</button>
        </div>
      </div>
    </section>
  );
};

export default IntroductionSection;