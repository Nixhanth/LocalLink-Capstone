// frontend/src/pages/Home.jsx
import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>🛒 LocalLink</h1>
        <input type="text" placeholder="Search nearby stores..." />
      </header>

      <section className="hero">
        <h2>Support Your Local Community</h2>
        <p>Discover amazing shops near you and shop locally through LocalLink.</p>
        <div className="hero-buttons">
          <button onClick={() => navigate('/shops')} className="explore-btn">
            Explore Stores
          </button>
          <button className="learn-btn">Learn More</button>
        </div>
      </section>

      <section className="categories">
        <h3>🔥 Top Categories</h3>
        <div className="category-list">
          {['Groceries', 'Electronics', 'Fashion', 'Medicine'].map((cat) => (
            <div key={cat} className="category-item">
              {cat}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;