const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { Trip } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'TRIP']),
  validate({
    body: Joi.array().items(Trip.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const trips = await Trip.bulkCreate(req.body);

      res.status(201).json(trips);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'TRIP']),
  async (req, res) => {
    try {
      const trips = await Trip.findAll();

      res.status(200).json(trips);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['VIEW', 'TRIP', ':params.id']),
  async (req, res) => {
    try {
      const trip = await Trip.findByPk(req.params.id);

      if (trip) {
        res.status(200).json(trip);
      } else {
        res.status(404).json({ error: 'Trip not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['UPDATE', 'TRIP', ':params.id']),
  shouldConfer(Trip),
  async (req, res) => {
    try {
      const trip = await Trip.findByPk(req.params.id);

      if (trip) {
        await trip.update(req.body);
        res.status(200).json(trip);
      } else {
        res.status(404).json({ error: 'Trip not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['DELETE', 'TRIP', ':params.id']),
  async (req, res) => {
    try {
      const trip = await Trip.findByPk(req.params.id);

      if (trip) {
        await trip.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Trip not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
