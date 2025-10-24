import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const PaymentCheckout = () => {
  const { cart } = useContext(CartContext);
  const token = localStorage.getItem('token');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = async () => {
    const items = cart.map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const res = await fetch('/api/payments/stripe/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ items, totalAmount: total }),
    });

    const data = await res.json();
    if (data.url) {
      window.location.href = data.url; // Redirect to Stripe
    }
  };

  return (
    <div className="checkout-container">
      <h2>Stripe Payment</h2>
      <p>You're paying ₹{total}</p>
      <button onClick={handlePayment}>Pay with Card 💳</button>
    </div>
  );
};

export default PaymentCheckout;