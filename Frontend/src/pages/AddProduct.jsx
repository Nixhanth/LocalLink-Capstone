// src/pages/AddProduct.jsx
import React, { useState, useEffect } from 'react';
import './AddProduct.css';

const AddProduct = () => {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    image: null, // image file
    shopId: '',
  });

  const [shops, setShops] = useState([]); // Shops owned by authenticated user
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  // Fetch shops owned by this user
  useEffect(() => {
    fetch('/api/shops/mine', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setShops(data));
  }, [token]);

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      setMessage('✅ Product added!');
      setForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        image: null,
        shopId: '',
      });
    } else {
      setMessage(data.message || '❌ Failed to add product.');
    }
  };

  return (
    <div className="product-form-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <select name="shopId" onChange={handleChange} value={form.shopId} required>
          <option value="">Select your shop</option>
          {shops.map((shop) => (
            <option key={shop._id} value={shop._id}>
              {shop.name}
            </option>
          ))}
        </select>

        <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="stock" type="number" placeholder="Stock Quantity" value={form.stock} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} value={form.description} required />
        <input type="file" name="image" accept="image/*" onChange={handleChange} required />

        <button type="submit">Add Product</button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

export default AddProduct;