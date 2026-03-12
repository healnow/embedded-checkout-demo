const express = require('express');
const axios = require('axios');

module.exports = () => {
  const router = express.Router();

  router.post('/checkout-session', (req, res) => {
    // Make an API call to create an checkout session
    axios.post(`${process.env.API_URL}/checkout/sessions`, {
      patient: {
        first_name: "John",
        last_name: "Doe",
        dob: "1999-12-31",
        phone: "+12125550111",
        email: "test@example.com"
      },
      items: [
        {
          name: "Azelaic Acid 15% Gel",
          unit_price_in_cents: 4500,
          qty: 2
        },
        {
          name: "C-Vitamin B Complex (High)",
          unit_price_in_cents: 6000,
          qty: 3
        },
      ]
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