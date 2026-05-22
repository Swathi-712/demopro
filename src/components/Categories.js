import React from 'react';
import './Categories.css';

const Categories = () => {
  const categories = [
    { name: 'Pizza', icon: '🍕', items: '12 Items', color: '#ff6b35' },
    { name: 'Burger', icon: '🍔', items: '8 Items', color: '#ffa500' },
    { name: 'Sushi', icon: '🍣', items: '10 Items', color: '#2ecc71' },
    { name: 'Pasta', icon: '🍝', items: '6 Items', color: '#e74c3c' },
    { name: 'Desserts', icon: '🍰', items: '15 Items', color: '#9b59b6' },
    { name: 'Drinks', icon: '🥤', items: '20 Items', color: '#3498db' }
  ];

  return (
    <section id="categories" className="categories">
      <div className="categories-container">
        <span className="section-subtitle">What We Offer</span>
        <h2 className="section-title">Food Categories</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div key={index} className="category-card">
              <div className="category-icon" style={{ background: category.color + '20' }}>
                <span>{category.icon}</span>
              </div>
              <h3>{category.name}</h3>
              <p>{category.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;