import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './OrderDetails.css';

const OrderDetails = () => {
  const { id } = useParams(); // Order ID from URL
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch(`/api/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => {
        setOrder(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching order:', err);
        setLoading(false);
      });
  }, [id, token]);

  if (loading) {
    return <p>Loading order...</p>;
  }

  if (!order) {
    return <p>Order not found or unauthorized.</p>;
  }

  return (
    <div className="order-detail-container">
      <h2>📄 Order Details</h2>
      <p><strong>Order ID:</strong> {order._id}</p>
      <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
      <p><strong>Total Paid:</strong> ₹{order.totalAmount}</p>
      <p><strong>Payment Status:</strong> {order.paid ? '✅ Paid' : '❌ Unpaid'}</p>
      
      <h3>🧾 Items:</h3>
      <ul>
        {order.items.map(item => (
          <li key={item.product._id}>
            {item.product.name} - ₹{item.product.price} × {item.quantity} = ₹{item.product.price * item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderDetails;