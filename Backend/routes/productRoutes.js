const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const upload = multer({ storage });

const { addProduct } = require('../controllers/productController');

router.post('/', protect, upload.single('image'), addProduct);

module.exports = router;