import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="container">
        <h2 className="section-title">Về chúng tôi</h2>
        <p className="about-text">
          Noble là nhà phát triển tiên phong trong lĩnh vực bất động sản xa xỉ phẩm, 
          mang đến những không gian sống đẳng cấp, kết hợp giữa kiến trúc tinh xảo và 
          công nghệ hiện đại. Chúng tôi tin rằng, mỗi công trình không chỉ là một ngôi nhà, 
          mà còn là một tác phẩm nghệ thuật, là di sản của sự thịnh vượng.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;