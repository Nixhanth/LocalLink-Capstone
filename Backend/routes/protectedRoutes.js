// backend/routes/protectedRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');

// Example protected route
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    message: 'You are authorized 🛡️',
    user: req.user,
  });
});

module.exports = router;