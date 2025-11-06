const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { Vehicle, OEM, VehicleModel } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');
const sequelize = require('../database');

const router = express.Router();

router.post(
  '/',
  // shouldHavePermissions(['CREATE', 'ASSET']),
  validate({
    // Temp: Allow unknown props
    body: Joi.array()
      .items(Vehicle.validator.unknown(true))
      .min(1)
      .required()
      .messages({
        'array.min': 'Body must contain at least one vehicle',
        'array.base': 'Body must be an array of vehicles',
      }),
  }),
  async (req, res) => {
    const transaction = await sequelize.transaction();

    try {
      // const vehicles = await Vehicle.bulkCreate(req.body);

      const vehicles = [];

      // Fixme: Temp: Create or find OEM for each vehicle
      for (let vehicle of req.body) {
        const [oem] = await OEM.findOrCreate({
          where: { name: vehicle.OEM },
          defaults: { name: vehicle.OEM },
          transaction,
        });

        const [model] = await VehicleModel.findOrCreate({
          where: { name: vehicle.model },
          defaults: { name: vehicle.model },
          transaction,
        });

        await model.setOEM(oem, { transaction });

        vehicle = await Vehicle.create(vehicle, { transaction });

        await vehicle.setOEM(oem, { transaction });
        await vehicle.setModel(model, { transaction });

        vehicle = vehicle.toJSON();
        vehicle.model = model.name;
        vehicle.OEM = oem.name;

        vehicles.push(vehicle);
      }

      await transaction.commit();
      res.status(201).json(vehicles);
    } catch (err) {
      await transaction.rollback();
      console.log(err);
      res.status(400).json({ error: err.message, err: err.toString() });
    }
  }
);

router.get(
  '/',
  // shouldHavePermissions(['VIEW_ALL', 'ASSET']),
  async (req, res) => {
    try {
      let vehicles = await Vehicle.findAll({
        include: [
          { model: OEM, as: 'OEM', attributes: ['name'] },
          { model: VehicleModel, as: 'model', attributes: ['name'] },
        ],
      });

      vehicles = vehicles.map((vehicle) => {
        vehicle = vehicle.toJSON();
        vehicle.OEM = vehicle.OEM?.name;
        vehicle.model = vehicle.model?.name;

        return vehicle;
      });

      res.status(200).json(vehicles);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['VIEW', 'ASSET', ':params.id']),
  async (req, res) => {
    try {
      let vehicle = await Vehicle.findByPk(req.params.id, {
        include: [
          { model: OEM, as: 'OEM' },
          { model: VehicleModel, as: 'model', attributes: ['name'] },
        ],
      });

      if (vehicle) {
        vehicle = vehicle.toJSON();
        vehicle.OEM = vehicle.OEM?.name;
        vehicle.model = vehicle.model?.name;
        res.status(200).json(vehicle);
      } else {
        res.status(404).json({ error: 'Vehicle not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['UPDATE', 'ASSET', ':params.id']),
  shouldConfer(Vehicle),
  async (req, res) => {
    try {
      let vehicle = await Vehicle.findByPk(req.params.id, {
        include: [
          { model: OEM, as: 'OEM', attributes: ['name'] },
          { model: VehicleModel, as: 'model', attributes: ['name'] },
        ],
      });

      if (vehicle) {
        await vehicle.update(req.body);

        vehicle = vehicle.toJSON();
        vehicle.OEM = vehicle.OEM?.name;
        vehicle.model = vehicle.model?.name;

        res.status(200).json(vehicle);
      } else {
        res.status(404).json({ error: 'Vehicle not found' });
      }
    } catch (err) {
      console.log(err);
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  // shouldHavePermissions(['DELETE', 'ASSET', ':params.id']),
  async (req, res) => {
    try {
      const vehicle = await Vehicle.findByPk(req.params.id);

      if (vehicle) {
        await vehicle.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Vehicle not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
