// src/components/Footer.js

import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-columns">
          {/* Column 1: Noble Logo & Info */}
          <div className="footer-column noble-info-column">
            <div className="footer-logo">
              <img src="/path/to/noble-logo-footer.svg" alt="Noble Logo" />
            </div>
            <div className="company-info">
              <h4>CÔNG TY CỔ PHẦN KINH DOANH<br />BẤT ĐỘNG SẢN NOBLE</h4>
              <p>
                <i className="fas fa-map-marker-alt"></i> 6-03, Tòa Sunshine Golden River, P. Phú Thượng, TP.Hà Nội
              </p>
              <p>
                <i className="fas fa-envelope"></i> info@noble.vn
              </p>
              <p>
                <i className="fas fa-phone"></i> (+84) 337 809 018
              </p>
            </div>
          </div>

          {/* Column 2: Về Noble */}
          <div className="footer-column about-noble-column">
            <h4>VỀ NOBLE</h4>
            <ul>
              <li><a href="#">Giới thiệu</a></li>
              <li><a href="#">Dự án</a></li>
              <li><a href="#">Tin tức</a></li>
              <li><a href="#">Liên hệ</a></li>
            </ul>
          </div>

          {/* Column 3: Đăng ký nhận tin */}
          <div className="footer-column newsletter-column">
            <h4>ĐĂNG KÝ NHẬN TIN</h4>
            <div className="newsletter-form">
              <input type="email" placeholder="Email..." className="newsletter-input" />
              <button type="submit" className="newsletter-button">Đăng ký</button>
            </div>
          </div>

          {/* Column 4: Kết nối */}
          <div className="footer-column social-column">
            <h4>KẾT NỐI VỚI CHÚNG TÔI</h4>
            <div className="social-icons">
              <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-youtube"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-tiktok"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-bottom">
          <p>&copy; Website chính thức của công ty cổ phần kinh doanh bất động sản Noble, được thiết kế và phát triển bởi <a href="https://vibet.com.vn" target="_blank" rel="noopener noreferrer">VIBET Group</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;