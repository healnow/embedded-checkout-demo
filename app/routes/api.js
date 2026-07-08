const express = require('express');
const axios = require('axios');

module.exports = () => {
  const router = express.Router();

  router.post('/cart', (req, res) => {
    // Make an API call to create a cart
    axios.post(`${process.env.API_URL}/carts`, {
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
        price_in_cents: 2000,
        count: 2,
        tax_in_cents: 100,
        is_removable: true
      },
      {
          type: 'product',
          product_id: 'cLWh0Ul6x9dhcq4X',
          count: 3
      }]
    }, {
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`
      }
    }).then(response => {
      res.json(response.data);
    }).catch(error => {
      res.status(400);
      res.json(error.response.data);
    });
  });

  router.post('/payments', (req, res) => {
    const { token } = req.body;

    // Make an API call to create an order
    axios.post(`${process.env.API_URL}/orders`, {
      description: 'Test payment by John Doe',
      patient: {
        first_name: 'John',
        last_name: 'Doe',
        dob: '1999-12-31',
        phone: '+12125550111',
        email: 'test@example.com'
      },
      items: [{
        name: 'Azelaic Acid 15% Gel',
        unit_price_in_cents: 4500,
        qty: 2
      }, {
        name: 'C-Vitamin B Complex (High)',
        unit_price_in_cents: 6000,
        qty: 3
      }]
    }, {
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`
      }
    }).then(response => {
      res.json(response.data);
    }).catch(error => {
      res.status(400);
      res.json(error);
    });
  });

  return router;
};