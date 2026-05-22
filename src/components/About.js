import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-image">
          <div className="image-grid">
            <img 
              src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?w=300&h=400&fit=crop"
              alt="Restaurant interior"
              className="grid-img-1"
            />
            <img 
              src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?w=300&h=200&fit=crop"
              alt="Chef cooking"
              className="grid-img-2"
            />
            <img 
              src="https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?w=300&h=200&fit=crop"
              alt="Food presentation"
              className="grid-img-3"
            />
          </div>
        </div>
        <div className="about-content">
          <span className="about-badge">About Us</span>
          <h2 className="about-title">
            We Are <span className="highlight">Foodeez</span>
          </h2>
          <p className="about-text">
            At Foodeez, we believe that great food brings people together. Our journey began 
            with a simple mission: to serve authentic, delicious, and high-quality Indian cuisine 
            that captures the essence of traditional recipes with a modern twist.
          </p>
          <div className="about-features">
            <div className="feature">
              <div className="feature-icon">🍳</div>
              <div>
                <h4>Expert Chefs</h4>
                <p>Master chefs from across India</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">🌿</div>
              <div>
                <h4>Fresh Ingredients</h4>
                <p>100% natural and organic</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">⏱️</div>
              <div>
                <h4>Fast Delivery</h4>
                <p>Hot and fresh at your doorstep</p>
              </div>
            </div>
          </div>
          <button className="btn">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default About;