// backend/routes/shopRoutes.js
const express = require('express');
const router = express.Router();

const { getShopProducts } = require('../controllers/productController');
router.get('/:id/products', getShopProducts);

const {
  getAllShops,
  createShop,
  getMyShops,
} = require('../controllers/shopController');

const { protect } = require('../middlewares/authMiddleware');

// Public: Get all shops
router.get('/', getAllShops);

// Protected: Get shops for current logged in shop owner
router.get('/mine', protect, getMyShops);

// Protected: Create new shop
router.post('/', protect, createShop);

module.exports = router;