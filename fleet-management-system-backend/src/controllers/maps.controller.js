const express = require('express');
const axios = require('axios');
const router = express.Router();

const TOMTOM_API_KEY = process.env.TOMTOM_API_KEY;
const TOMTOM_API_URL = process.env.TOMTOM_API_URL;

router.post('/route', async (req, res) => {
  const { addresses } = req.body;

  try {
    const routeResponse = await axios.post(
      `/routing/1/calculateRoute.json?key=${TOMTOM_API_KEY}`,
      {
        locations: addresses
          .map((address) => `${address.lat},${address.lng}`)
          .join(':'),
        travelMode: 'car',
      }
    );

    res.json(routeResponse.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate route' });
  }
});

router.get('/markers', async (req, res) => {
  try {
    const markers = [
      { lat: 52.370216, lng: 4.895168, icon: '/path/to/icon1.png' },
      { lat: 52.375218, lng: 4.899175, icon: '/path/to/icon2.png' },
    ];

    res.json(markers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch markers' });
  }
});

module.exports = router;
