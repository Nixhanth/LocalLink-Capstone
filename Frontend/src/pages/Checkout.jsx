import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [message, setMessage] = useState('');
  const token = localStorage.getItem('token');

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      setMessage('🛒 Cart is empty!');
      return;
    }

    const orderPayload = {
      items: cart.map((item) => ({
        product: item._id,
        quantity: item.quantity,
      })),
      totalAmount: total,
    };

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderPayload),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage('✅ Order placed successfully!');
      clearCart();
    } else {
      setMessage(data.message || 'Something went wrong!');
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      {cart.map((item) => (
        <div key={item._id} className="checkout-item">
          <span>{item.name} (x{item.quantity})</span>
          <span>₹{item.price * item.quantity}</span>
        </div>
      ))}
      <h3>Total: ₹{total}</h3>

      <button onClick={handlePlaceOrder} className="place-order-btn">
        Place Order
      </button>

      {message && <p className="checkout-message">{message}</p>}
    </div>
  );
};

export default Checkout;