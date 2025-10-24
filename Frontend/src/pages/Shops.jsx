// frontend/src/pages/Shops.jsx
import React, { useEffect, useState } from 'react';
import './Shops.css';

const Shops = () => {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/shops')
      .then((res) => res.json())
      .then((data) => {
        setShops(data);
        setLoading(false);
      })
      .catch((err) => console.error('Error fetching shops:', err));
  }, []);

  return (
    <div className="shops-container">
      <h1>🧭 Nearby Shops</h1>
      {loading ? (
        <p>Loading shops...</p>
      ) : (
        <div className="shops-grid">
          {shops.map((shop) => (
            <div key={shop.id} className="shop-card">
              <h2>{shop.name}</h2>
              <p>🛍️ Category: {shop.category}</p>
              <button className="shop-btn">View Products</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shops;