import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>Food<span>eez</span></h3>
            <p>Experience the authentic flavors of India with Foodeez. We bring the best of Indian cuisine to your doorstep.</p>
            <div className="social-links">
              <button className="social-link" aria-label="Facebook">📘</button>
              <button className="social-link" aria-label="Instagram">📸</button>
              <button className="social-link" aria-label="Twitter">🐦</button>
              <button className="social-link" aria-label="YouTube">▶️</button>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a></li>
              <li><a href="#about" onClick={(e) => handleSmoothScroll(e, '#about')}>About Us</a></li>
              <li><a href="#menu" onClick={(e) => handleSmoothScroll(e, '#menu')}>Our Menu</a></li>
              <li><a href="#services" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</a></li>
              <li><a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Opening Hours</h4>
            <ul>
              <li>Monday - Friday: 10AM - 11PM</li>
              <li>Saturday: 11AM - 12AM</li>
              <li>Sunday: 11AM - 10PM</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe for special offers!</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Foodeez. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;