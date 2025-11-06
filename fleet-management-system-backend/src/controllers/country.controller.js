const express = require('express');
const {
  validate,
  shouldBeNumericID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { Country } = require('../models');
const Joi = require('joi');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'COUNTRY']),
  validate({
    body: Joi.array().items(Country.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const countries = await Country.bulkCreate(req.body);

      res.status(201).json(countries);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'COUNTRY']),
  async (req, res) => {
    try {
      const countries = await Country.findAll();

      res.status(200).json(countries);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['VIEW', 'COUNTRY', ':params.id']),
  async (req, res) => {
    try {
      const country = await Country.findByPk(req.params.id);

      if (country) {
        res.status(200).json(country);
      } else {
        res.status(404).json({ error: 'Country not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['UPDATE', 'COUNTRY', ':params.id']),
  shouldConfer(Country),
  async (req, res) => {
    try {
      const country = await Country.findByPk(req.params.id);

      if (country) {
        await country.update(req.body);
        res.status(200).json(country);
      } else {
        res.status(404).json({ error: 'Country not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['DELETE', 'COUNTRY', ':params.id']),
  async (req, res) => {
    try {
      const country = await Country.findByPk(req.params.id);

      if (country) {
        await country.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Country not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
