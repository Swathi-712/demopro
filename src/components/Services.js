import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { icon: '🚚', title: 'Fast Delivery', description: '30-minute delivery or free' },
    { icon: '🍳', title: 'Quality Food', description: '100% fresh ingredients' },
    { icon: '💳', title: 'Easy Payment', description: 'Multiple payment options' },
    { icon: '🎉', title: 'Special Offers', description: 'Daily discounts and deals' },
    { icon: '📞', title: '24/7 Support', description: 'Customer service anytime' },
    { icon: '🏆', title: 'Best Chefs', description: 'Expertly prepared meals' }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <span className="section-subtitle">Why Choose Us</span>
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;