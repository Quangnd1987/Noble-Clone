// src/components/HeroSection.js
import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './HeroSection.css'; // File CSS tùy chỉnh của bạn

const HeroSection = () => {
  const settings = {
    dots: true, // Hiển thị các chấm tròn chỉ mục
    infinite: true, // Lặp lại vô hạn
    speed: 1000, // Tốc độ chuyển đổi giữa các slide (miligiây)
    slidesToShow: 1, // Hiển thị 1 slide
    slidesToScroll: 1, // Cuộn 1 slide mỗi lần
    autoplay: true, // Tự động chạy
    autoplaySpeed: 5000, // Thời gian giữa các slide (miligiây)
    fade: true, // Hiệu ứng mờ dần
    cssEase: 'linear'
  };

  const slides = [
    {
      image: 'https://noble.vn/wp-content/uploads/2025/01/Banner-TV-2.jpg',
      title: 'NOBLE PALACE TAY THANG LONG',
      subtitle: 'Thành phố văn hoá, ánh sáng và nghệ thuật, tiên phong đưa công nghệ AI tối đa vào đô thị',
      link: 'https://palacetaythanglong.noble.vn/'
    },
    {
      image: 'https://noble.vn/wp-content/uploads/2025/01/Banner-TV-4.jpg',
      title: 'NOBLE PALACE TAY HO',
      subtitle: 'Bộ sưu tập biệt thự và dinh thự "The Highness Residences" đầu tiên tại Việt Nam',
      link: 'https://palace.noble.vn/'
    },
    {
      image: 'https://noble.vn/wp-content/uploads/2024/08/Banner-2-test-2.jpg',
      title: 'NOBLE CRYSTAL TAY HO WORLDHOTELS RESIDENCE',
      subtitle: 'Bộ sưu tập Sky Villas Branded Residences phiên bản giới hạn đầu tiên tại Tây Hồ Tây',
      link: 'https://crystaltayho.noble.vn/'
    },
  ];

  return (
    <div className="hero-slider-container">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div className="hero-slide-item" key={index}>
            <img className="hero-slide-image" src={slide.image} alt={slide.title} />
            <div className="hero-slide-content">
              <div className="text-box">
                <h3 className="slide-title">{slide.title}</h3>
                <p className="slide-subtitle">{slide.subtitle}</p>
                <a href={slide.link} target="_blank" rel="noopener noreferrer" className="slide-link">
                  <i className="fa-solid fa-angles-right"></i> Tìm hiểu dự án
                </a>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSection;