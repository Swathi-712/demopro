import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Food Blogger",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "Absolutely amazing food! The butter chicken is the best I've ever had. The delivery was super fast and the packaging was excellent.",
      rating: 5
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Regular Customer",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      text: "I've been ordering from Foodeez for months now. The quality is consistently great and the flavors are authentic. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: "Amit Kumar",
      role: "Food Enthusiast",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      text: "The biryani is to die for! Great portion sizes and reasonable prices. Will definitely order again.",
      rating: 4
    },
    {
      id: 4,
      name: "Neha Gupta",
      role: "Chef",
      image: "https://randomuser.me/api/portraits/women/89.jpg",
      text: "As a chef myself, I appreciate the authentic flavors and fresh ingredients used. The paneer tikka is exceptional!",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 2;

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < testimonials.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentIndex - 1 >= 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(testimonials.length - itemsPerPage);
    }
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <section id="testimonials" className="testimonials">
      <div className="testimonials-container">
        <span className="section-subtitle">What Our Customers Say</span>
        <h2 className="section-title">Testimonials</h2>
        
        <div className="testimonials-slider">
          <button className="slider-btn prev" onClick={prevSlide}>❮</button>
          
          <div className="testimonials-grid">
            {visibleTestimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
          
          <button className="slider-btn next" onClick={nextSlide}>❯</button>
        </div>
        
        <div className="slider-dots">
          {Array.from({ length: Math.ceil(testimonials.length / itemsPerPage) }).map((_, idx) => (
            <span 
              key={idx}
              className={`dot ${currentIndex / itemsPerPage === idx ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx * itemsPerPage)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;