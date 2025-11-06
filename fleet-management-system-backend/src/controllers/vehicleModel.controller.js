const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeNumericID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { VehicleModel } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'VEHICLE_MODEL']),
  validate({
    body: Joi.array().items(VehicleModel.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const vehicleModels = await VehicleModel.bulkCreate(req.body);

      res.status(201).json(vehicleModels);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'VEHICLE_MODEL']),
  async (req, res) => {
    try {
      const vehicleModels = await VehicleModel.findAll();

      res.status(200).json(vehicleModels);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['VIEW', 'VEHICLE_MODEL', ':params.id']),
  async (req, res) => {
    try {
      const vehicleModel = await VehicleModel.findByPk(req.params.id);

      if (vehicleModel) {
        res.status(200).json(vehicleModel);
      } else {
        res.status(404).json({ error: 'Vehicle Model not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['UPDATE', 'VEHICLE_MODEL', ':params.id']),
  shouldConfer(VehicleModel),
  async (req, res) => {
    try {
      const vehicleModel = await VehicleModel.findByPk(req.params.id);

      if (vehicleModel) {
        await vehicleModel.update(req.body);
        res.status(200).json(vehicleModel);
      } else {
        res.status(404).json({ error: 'Vehicle Model not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeNumericID('params.id'),
  shouldHavePermissions(['DELETE', 'VEHICLE_MODEL', ':params.id']),
  async (req, res) => {
    try {
      const vehicleModel = await VehicleModel.findByPk(req.params.id);

      if (vehicleModel) {
        await vehicleModel.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Vehicle Model not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
