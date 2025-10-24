import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('/api/orders/mine', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading orders:', err);
        setLoading(false);
      });
  }, [token]);

  return (
    <div className="orders-container">
      <h2>📦 My Orders</h2>
      {loading ? <p>Loading orders...</p> : orders.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <div className="order-list">
          {orders.map(order => (
            <Link to={`/my-orders/${order._id}`} key={order._id} className="order-link">
              <div className="order-card">
                <p><strong>Order ID:</strong> {order._id}</p>
                <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                <p><strong>Total:</strong> ₹{order.totalAmount}</p>
                <h4>Items:</h4>
                <ul>
                  {order.items.map(item => (
                    <li key={item.product._id}>{item.product.name} x {item.quantity}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;