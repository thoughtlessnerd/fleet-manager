const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { City } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'CITY']),
  validate({
    body: Joi.array().items(City.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const cities = await City.bulkCreate(req.body);

      res.status(201).json(cities);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'CITY']),
  async (req, res) => {
    try {
      const cities = await City.findAll();

      res.status(200).json(cities);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['VIEW', 'CITY', ':params.id']),
  async (req, res) => {
    try {
      const city = await City.findByPk(req.params.id);

      if (city) {
        res.status(200).json(city);
      } else {
        res.status(404).json({ error: 'City not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['UPDATE', 'CITY', ':params.id']),
  shouldConfer(City),
  async (req, res) => {
    try {
      const city = await City.findByPk(req.params.id);

      if (city) {
        await city.update(req.body);
        res.status(200).json(city);
      } else {
        res.status(404).json({ error: 'City not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['DELETE', 'CITY', ':params.id']),
  async (req, res) => {
    try {
      const city = await City.findByPk(req.params.id);

      if (city) {
        await city.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'City not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
