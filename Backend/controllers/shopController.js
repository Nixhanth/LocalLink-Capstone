// backend/controllers/shopController.js
const Shop = require('../models/Shop');

// @desc    Get all shops (public)
exports.getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find().populate('owner', 'name email');
    res.status(200).json(shops);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching shops' });
  }
};

// @desc    Get shops owned by logged in user (protected)
exports.getMyShops = async (req, res) => {
  try {
    const shops = await Shop.find({ owner: req.user._id });
    res.status(200).json(shops);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching your shops' });
  }
};

// @desc    Create a new shop (protected)
exports.createShop = async (req, res) => {
  const { name, description, address, category } = req.body;

  if (req.user.role !== 'shop') {
    return res.status(403).json({ message: 'Only shop owners can create shops' });
  }

  try {
    const shop = await Shop.create({
      name,
      description,
      address,
      category,
      owner: req.user._id,
    });

    res.status(201).json(shop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create shop' });
  }
};