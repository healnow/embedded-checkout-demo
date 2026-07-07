const express = require('express');
const axios = require('axios');

const DEMO_CART_PAYLOAD = {
  patient: {
    first_name: 'John',
    last_name: 'Doe',
    dob: '1999-12-31',
    phone: '+12125550111',
    email: 'test@example.com'
  },
  items: [{
    type: 'fee',
    name: 'Azelaic Acid 15% Gel',
    price_in_cents: 4500,
    count: 2,
    tax_in_cents: 0,
    is_removable: true
  }, {
    type: 'fee',
    name: 'C-Vitamin B Complex (High)',
    price_in_cents: 6000,
    count: 3,
    tax_in_cents: 0,
    is_removable: true
  }]
};

const checkoutBaseFromCart = (cart) => {
  if (process.env.CHECKOUT_URL) {
    return new URL(process.env.CHECKOUT_URL).origin;
  }

  if (cart.checkout_url) {
    return new URL(cart.checkout_url).origin;
  }

  return 'http://localhost:8001';
};

const toSessionShape = (cart) => ({
  checkout_url: `${checkoutBaseFromCart(cart)}/c/${cart.id}`,
  items: (cart.items || []).map(item => ({
    name: item.name,
    qty: item.count,
    unit_price_in_cents: item.price_in_cents,
    total_in_cents: item.total_in_cents
  })),
  totals: {
    subtotal_in_cents: cart.subtotal_in_cents,
    fees_in_cents: cart.fees_in_cents,
    tax_in_cents: cart.tax_in_cents ?? 0,
    shipping_price_in_cents: 0
  },
  total_in_cents: cart.total_in_cents
});

module.exports = () => {
  const router = express.Router();

  router.post('/checkout-session', async (req, res) => {
    try {
      const { data: cart } = await axios.post(`${process.env.API_URL}/carts`, DEMO_CART_PAYLOAD, {
        headers: {
          Authorization: `Bearer ${process.env.API_KEY}`
        }
      });

      res.json(toSessionShape(cart));
    } catch (error) {
      const status = error.response?.status || 400;
      const body = error.response?.data || { error: error.message };

      res.status(status).json(body);
    }
  });

  return router;
};
