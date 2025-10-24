const express = require('express');
const router = express.Router();
const { createStripeCheckout } = require('../controllers/paymentController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/stripe/checkout', protect, createStripeCheckout);

module.exports = router;