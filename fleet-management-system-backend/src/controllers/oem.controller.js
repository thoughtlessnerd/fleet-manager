const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { OEM } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'OEM']),
  validate({
    body: Joi.array().items(OEM.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const oems = await OEM.bulkCreate(req.body);

      res.status(201).json(oems);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'OEM']),
  async (req, res) => {
    try {
      const oems = await OEM.findAll();

      res.status(200).json(oems);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['VIEW', 'OEM', ':params.id']),
  async (req, res) => {
    try {
      const oem = await OEM.findByPk(req.params.id);

      if (oem) {
        res.status(200).json(oem);
      } else {
        res.status(404).json({ error: 'OEM not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['UPDATE', 'OEM', ':params.id']),
  shouldConfer(OEM),
  async (req, res) => {
    try {
      const oem = await OEM.findByPk(req.params.id);

      if (oem) {
        await oem.update(req.body);
        res.status(200).json(oem);
      } else {
        res.status(404).json({ error: 'OEM not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['DELETE', 'OEM', ':params.id']),
  async (req, res) => {
    try {
      const oem = await OEM.findByPk(req.params.id);

      if (oem) {
        await oem.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'OEM not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
