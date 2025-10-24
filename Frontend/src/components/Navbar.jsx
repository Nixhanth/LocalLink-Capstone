import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // optional styling

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>LocalLink</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/shops">Shops</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/checkout">Checkout</Link>
        <Link to="/my-orders">My Orders</Link>
        {/* {user?.role === 'shop' && (
        <Link to="/dashboard/orders">My Shop Orders</Link>
        )} */}
        <Link to="/map">Map</Link>
      </div>
    </nav>
  );
};

export default Navbar;