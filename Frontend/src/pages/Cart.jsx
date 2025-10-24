import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>🛒 Your cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map(item => (
              <li key={item._id}>
                <div className="cart-item">
                  <span>{item.name}</span>
                  <span>Qty: 
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      onChange={(e) => updateQuantity(item._id, parseInt(e.target.value))}
                    />
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                  <button onClick={() => removeFromCart(item._id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <h3>Total: ₹{total}</h3>
          {/* We'll do checkout next */}
          <button className="checkout-btn">Proceed to Checkout</button>
          <button onClick={clearCart} className="clear-btn">Clear Cart</button>
        </>
      )}
    </div>
  );
};

export default Cart;