// src/App.js

import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SideNav from './components/SideNav';
import IntroductionSection from './components/IntroductionSection';
import ProjectsSection from './components/ProjectsSection';
import LifestyleSection from './components/LifestyleSection';
import PhilosophySection from './components/PhilosophySection';
import NewsSection from './components/NewsSection';
import MagazineSection from './components/MagazineSection';
import PartnersSection from './components/PartnersSection';
import Footer from './components/Footer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleMenuClick = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) { // Hiện nút khi cuộn quá 300px
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="App">
      <Header onMenuClick={handleMenuClick} />
      
      <HeroSection />
      
      <SideNav isOpen={isMenuOpen} onClose={handleCloseMenu} />
      
      <IntroductionSection />
      {/* Các section khác */}
      <ProjectsSection />
      <LifestyleSection />
      <PhilosophySection />
      <NewsSection />
      <MagazineSection />
      <PartnersSection />
      <Footer />

      <div className={`scroll-to-top ${showScrollTop ? 'show' : ''}`} onClick={scrollToTop}>
        &#9650; {/* Mũi tên lên */}
      </div>
    </div>
  );
}

export default App;