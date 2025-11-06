const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { Hub } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  // shouldHavePermissions(['CREATE', 'HUB']),
  validate({
    body: Joi.array().items(Hub.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const hubs = await Hub.bulkCreate(req.body);

      res.status(201).json(hubs);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  // shouldHavePermissions(['VIEW_ALL', 'HUB']),
  async (req, res) => {
    try {
      const hubs = await Hub.findAll();

      res.status(200).json(hubs);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['VIEW', 'HUB', ':params.id']),
  async (req, res) => {
    try {
      const hub = await Hub.findByPk(req.params.id);

      if (hub) {
        res.status(200).json(hub);
      } else {
        res.status(404).json({ error: 'Hub not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['UPDATE', 'HUB', ':params.id']),
  shouldConfer(Hub),
  async (req, res) => {
    try {
      const hub = await Hub.findByPk(req.params.id);

      if (hub) {
        await hub.update(req.body);
        res.status(200).json(hub);
      } else {
        res.status(404).json({ error: 'Hub not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['DELETE', 'HUB', ':params.id']),
  async (req, res) => {
    try {
      const hub = await Hub.findByPk(req.params.id);

      if (hub) {
        await hub.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Hub not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
