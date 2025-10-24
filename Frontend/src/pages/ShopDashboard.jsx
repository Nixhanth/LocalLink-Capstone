// src/pages/ShopDashboard.jsx
import React, { useState } from 'react';
import './ShopDashboard.css';

const ShopDashboard = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    address: '',
    category: '',
  });

  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('/api/shops', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`, // ✅ protected
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('✅ Shop created successfully!');
      setForm({ name: '', description: '', address: '', category: '' });
    } else {
      setMessage(data.message || '❌ Error creating shop.');
    }
  };

  return (
    <div className="dashboard-container">
      <h1>Create Your Shop</h1>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Shop Name" required onChange={handleChange} value={form.name} />
        <input name="category" placeholder="Category (e.g., Grocery)" required onChange={handleChange} value={form.category} />
        <input name="address" placeholder="Shop Address" required onChange={handleChange} value={form.address} />
        <textarea name="description" placeholder="Shop Description..." required onChange={handleChange} value={form.description}></textarea>
        <button type="submit">Create Shop</button>
        {message && <p className="dashboard-message">{message}</p>}
      </form>
    </div>
  );
};

export default ShopDashboard;