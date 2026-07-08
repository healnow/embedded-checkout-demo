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
      items: [
        {
        type: 'fee',
        name: 'Azelaic Acid 15% Gel',
        price_in_cents: 2000,
        count: 2,
        tax_in_cents: 100,
        is_removable: true
      },
      {
          type: "prescription",
          name: "Lipitor",
          eid: "1234567890",
          rx_number: "RX-001",
          refill_number: 1,
          price_in_cents: 1500,
          qty: 30,
          days_supply: 30,
          drug_schedule: 0,
          is_refill:  false,
          filled_at: "2026-05-13",
          is_removable: false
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