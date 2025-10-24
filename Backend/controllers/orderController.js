const Order = require('../models/Order');

// @POST /api/orders
exports.placeOrder = async (req, res) => {
  const { items, totalAmount } = req.body;

  try {
    const newOrder = await Order.create({
      user: req.user._id,
      items,
      totalAmount,
    });

    res.status(201).json(newOrder);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to place order' });
  }
};

// @GET /api/orders/mine
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name price');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
};


exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name price')
      .populate('user', 'name email');

    if (!order) return res.status(404).json({ message: 'Order not found' });

    // Only allow owner to view their own order
    if (String(order.user._id) !== String(req.user._id)) {
      return res.status(403).json({ message: 'Not your order' });
    }

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
};


const Product = require('../models/Product');

// @route    GET /api/orders/shop
// @access   Private (shop owner)
// @desc     Get all orders containing this shop owner's products
exports.getOrdersForShopOwner = async (req, res) => {
  try {
    if (req.user.role !== 'shop') {
      return res.status(403).json({ message: 'Access denied. Not a shop.' });
    }

    // Find all products for this owner
    const ownerProducts = await Product.find({}).populate('shop');
    const ownerProductIds = ownerProducts
      .filter(p => String(p.shop.owner) === String(req.user._id))
      .map(p => String(p._id));

    if (ownerProductIds.length === 0) {
      return res.json([]); // No products, no orders
    }

    // Find orders where any item contains a product owned by this shop owner
    const orders = await Order.find({
      'items.product': { $in: ownerProductIds }
    })
      .populate('user', 'name email')
      .populate('items.product', 'name price');

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching shop owner orders' });
  }
};