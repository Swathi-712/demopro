import React from 'react';
import './Hero.css';

const Hero = () => {
  const handleOrderClick = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🔥 Since 2024</span>
          </div>
          <h1 className="hero-title">
            Taste the <span className="highlight">Authentic</span> Flavor of India
          </h1>
          <p className="hero-description">
            Experience the rich heritage of Indian cuisine with our carefully crafted dishes. 
            From spicy curries to aromatic biryanis, we bring the true taste of India to your plate.
          </p>
          <div className="hero-buttons">
            <button className="btn" onClick={handleOrderClick}>
              View Menu
            </button>
            <button className="btn btn-outline">
              Order Now
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>50+</h3>
              <p>Dishes</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Years</p>
            </div>
            <div className="stat">
              <h3>10k+</h3>
              <p>Customers</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-wrapper">
            <div className="hero-food-card">
              <img 
                src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?w=400&h=400&fit=crop"
                alt="Delicious Biryani"
              />
              <div className="food-rating">
                <span>⭐ 4.9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;