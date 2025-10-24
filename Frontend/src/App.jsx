// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Shops from './pages/Shops';
import Login from './pages/Login';
import Register from './pages/Register';
import ShopDashboard from './pages/ShopDashboard';
import AddProduct from './pages/AddProduct';
import Cart from './pages/Cart';
import ShopProducts from './pages/ShopProducts';
import Checkout from './pages/Checkout';
import Navbar from './components/Navbar'; // ✅ Optional: if you want a top nav
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';
import ShopOrders from './pages/ShopOrders';
import PaymentCheckout from './pages/PaymentCheckout';
import Success from './pages/Success';
import ShopMap from './pages/ShopMap';


function App() {
  return (
    <Router>
      {/* Optional shared layout component */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/dashboard/shop" element={<ShopDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard/product/add" element={<AddProduct />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shops/:id/products" element={<ShopProducts />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/my-orders/:id" element={<OrderDetails />} />       
        <Route path="/dashboard/orders" element={<ShopOrders />} />
        <Route path="/checkout/payment" element={<PaymentCheckout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/map" element={<ShopMap />} />
      </Routes>
    </Router>
  );
}

export default App;