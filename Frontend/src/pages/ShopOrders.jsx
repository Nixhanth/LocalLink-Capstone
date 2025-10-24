import React, { useEffect, useState } from 'react';
import './ShopOrders.css';

const ShopOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetch('/api/orders/shop', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch orders', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="shop-orders-container">
      <h2>📦 Shop's Orders</h2>
      {loading ? <p>Loading orders...</p> : orders.length === 0 ? (
        <p>No orders for your products yet.</p>
      ) : (
        <div className="shop-order-list">
          {orders.map(order => (
            <div className="shop-order-card" key={order._id}>
              <p><strong>Order:</strong> {order._id}</p>
              <p><strong>Buyer:</strong> {order.user.name}</p>
              <p><strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}</p>

              <h4>🛒 Items you sold:</h4>
              <ul>
                {order.items
                  .filter(item => item.product && item.product.name)
                  .map((item, idx) => (
                    <li key={idx}>
                      {item.product.name} — ₹{item.product.price} × {item.quantity}
                    </li>
                  ))}
              </ul>
              <p><strong>Total:</strong> ₹{order.totalAmount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopOrders;