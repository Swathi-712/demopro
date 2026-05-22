import React, { useState } from 'react';
import { menuData } from '../data/menuData';
import './Menu.css';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Veg', 'Non-Veg', 'Bread', 'Dessert'];

  const filteredItems = selectedCategory === 'All' 
    ? menuData 
    : menuData.filter(item => item.category === selectedCategory);

  return (
    <section id="menu" className="menu">
      <div className="menu-container">
        <span className="section-subtitle">Our Specialties</span>
        <h2 className="section-title">Featured Menu</h2>
        
        <div className="menu-categories">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map(item => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />
                <div className="menu-rating">
                  <span>⭐ {item.rating}</span>
                </div>
              </div>
              <div className="menu-card-content">
                <div className="menu-header">
                  <h3>{item.name}</h3>
                  <span className="menu-price">₹{item.price}</span>
                </div>
                <p className="menu-description">{item.description}</p>
                <button className="add-to-cart-btn">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;