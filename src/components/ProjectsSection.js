// src/components/ProjectsSection.js

import React, { useRef } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './ProjectsSection.css';

const projects = [
  {
    id: 1,
    name: 'NOBLE PALACE TAY THANG LONG',
    location: 'X. Ở, Đan Phượng, TP. Hà Nội',
    status: 'ĐANG MỞ BÁN',
    image: '/noble-palace-tay-thang-long.png',
    url: 'https://palacetaythanglong.noble.vn/'
  },
  {
    id: 2,
    name: 'NOBLE PALACE TAY HO',
    location: 'P. Phú Thượng, TP. Hà Nội',
    status: 'CHUẨN BỊ MỞ BÁN',
    image: '/noble-palace-tay-ho.png',
    url: 'https://palace.noble.vn/'
  },
  {
    id: 3,
    name: 'NOBLE CRYSTAL TAY HO',
    location: 'P. Phú Thượng, TP. Hà Nội',
    status: 'ĐANG MỞ BÁN',
    image: '/noble-crystal-tay-ho.jpg',
    url: 'https://crystaltayho.noble.vn/'
  },
  {
    id: 4,
    name: 'NOBLE VILLA LONG BIEN',
    location: 'P. Long Biên, TP. Hà Nội',
    status: 'ĐANG MỞ BÁN',
    image: '/noble-villa-long-bien.jpg',
    url: 'https://villalongbien.noble.vn/'
  },
];

const ProjectsSection = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false, // Tắt mũi tên mặc định của slick
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  const nextSlide = () => {
    sliderRef.current.slickNext();
  };

  const prevSlide = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <section className="projects-section">
      <div className="container">
        <h2 className="section-title-projects">
          Mở ra <span className="highlight-text">KỶ NGUYÊN MỚI</span>
          <br />
          của những bất động sản <span className="highlight-text">TIÊN PHONG</span>
        </h2>
        
        <Slider ref={sliderRef} {...settings} className="projects-slider">
          {projects.map(project => (
            <div key={project.id} className="project-card-wrapper">
              <div className="project-card">
                <img src={project.image} alt={project.name} className="project-image" />
                <div className="project-info">
                  <span className="project-status-box">{project.status}</span>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-location">{project.location}</p>
                  <a href={project.url} className="find-out-more-btn">Tìm hiểu dự án</a>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Các nút điều hướng tùy chỉnh */}
        <div className="custom-arrows-container">
          <button className="custom-arrow-btn prev-arrow" onClick={prevSlide}>
            <i className="arrow-icon">←</i>
          </button>
          <button className="custom-arrow-btn next-arrow" onClick={nextSlide}>
            <i className="arrow-icon">→</i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;