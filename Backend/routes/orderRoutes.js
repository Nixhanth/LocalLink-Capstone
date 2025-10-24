const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const {
  placeOrder,
  getMyOrders,
  getOrderById,
} = require('../controllers/orderController');

const { getOrdersForShopOwner } = require('../controllers/orderController');

router.get('/shop', protect, getOrdersForShopOwner);

router.post('/', protect, placeOrder);
router.get('/mine', protect, getMyOrders);
router.get('/shop', protect, getOrdersForShopOwner);
router.get('/:id', protect, getOrderById);

// Place a new order
router.post('/', protect, placeOrder);

// Get logged-in user's orders
router.get('/mine', protect, getMyOrders);

// Get individual order by ID
router.get('/:id', protect, getOrderById);

module.exports = router;