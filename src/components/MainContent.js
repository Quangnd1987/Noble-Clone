import React from 'react';
import './MainContent.css';

const MainContent = () => {
  return (
    <main className="main-content">
      <section className="projects-section">
        <h2>Các dự án nổi bật</h2>
        <div className="project-grid">
          <div className="project-item">
            <img src="https://via.placeholder.com/600x400" alt="Dự án Noble Palace" />
            <h3>Noble Palace Tay Ho</h3>
            <p>Dinh thự "The Highness Residences" đầu tiên tại Việt Nam.</p>
            <a href="/du-an/noble-palace-tay-ho" className="project-link">Xem chi tiết</a>
          </div>
          <div className="project-item">
            <img src="https://via.placeholder.com/600x400" alt="Dự án Noble Crystal" />
            <h3>Noble Crystal Tay Ho</h3>
            <p>Sky Villas Branded Residences phiên bản giới hạn.</p>
            <a href="/du-an/noble-crystal-tay-ho" className="project-link">Xem chi tiết</a>
          </div>
          <div className="project-item">
            <img src="https://via.placeholder.com/600x400" alt="Dự án Noble Palace Long Bien" />
            <h3>Noble Palace Long Bien</h3>
            <p>Bộ sưu tập dinh thự Branded Residences tại Long Biên.</p>
            <a href="/du-an/noble-palace-long-bien" className="project-link">Xem chi tiết</a>
          </div>
        </div>
      </section>

      <section className="about-noble-section">
        <h2>Về chúng tôi</h2>
        <p>
          Noble là nhà phát triển tiên phong trong lĩnh vực bất động sản xa xỉ phẩm,
          mang đến những không gian sống đẳng cấp, kết hợp giữa kiến trúc tinh xảo và
          công nghệ hiện đại.
        </p>
      </section>

      <section className="contact-section">
        <h2>Liên hệ tư vấn</h2>
        <p>Để nhận thông tin chi tiết về các dự án và chính sách bán hàng, vui lòng liên hệ với chúng tôi.</p>
        <button className="contact-button">Nhận tư vấn ngay</button>
      </section>
    </main>
  );
};

export default MainContent;