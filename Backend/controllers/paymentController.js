const stripe = require('../stripe');
const Order = require('../models/Order');

exports.createStripeCheckout = async (req, res) => {
  const { items, totalAmount } = req.body;

  try {
    const lineItems = items.map(item => ({
      price_data: {
        currency: 'inr',
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: lineItems,
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/checkout`,
      metadata: {
        userId: req.user._id.toString(),
        rawItems: JSON.stringify(items),
        totalAmount: totalAmount.toString(),
      },
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating Stripe session:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};