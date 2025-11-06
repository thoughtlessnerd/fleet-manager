const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { Driver } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'DRIVER']),
  validate({
    body: Joi.array().items(Driver.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const drivers = await Driver.bulkCreate(req.body);

      res.status(201).json(drivers);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'DRIVER']),
  async (req, res) => {
    try {
      const drivers = await Driver.findAll();

      res.status(200).json(drivers);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['VIEW', 'DRIVER', ':params.id']),
  async (req, res) => {
    try {
      const driver = await Driver.findByPk(req.params.id);

      if (driver) {
        res.status(200).json(driver);
      } else {
        res.status(404).json({ error: 'Driver not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['UPDATE', 'DRIVER', ':params.id']),
  shouldConfer(Driver),
  async (req, res) => {
    try {
      const driver = await Driver.findByPk(req.params.id);

      if (driver) {
        await driver.update(req.body);
        res.status(200).json(driver);
      } else {
        res.status(404).json({ error: 'Driver not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['DELETE', 'DRIVER', ':params.id']),
  async (req, res) => {
    try {
      const driver = await Driver.findByPk(req.params.id);

      if (driver) {
        await driver.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Driver not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
