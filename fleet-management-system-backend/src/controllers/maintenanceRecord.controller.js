const express = require('express');
const Joi = require('joi');
const {
  validate,
  shouldBeUUID,
  shouldConfer,
} = require('../middlewares/request.middleware');
const { MaintenanceRecord } = require('../models');
const { shouldHavePermissions } = require('../middlewares/rbac.middleware');

const router = express.Router();

router.post(
  '/',
  shouldHavePermissions(['CREATE', 'MAINTENANCE_RECORD']),
  validate({
    body: Joi.array().items(MaintenanceRecord.validator).min(1).required(),
  }),
  async (req, res) => {
    try {
      const maintenanceRecords = await MaintenanceRecord.bulkCreate(req.body);

      res.status(201).json(maintenanceRecords);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/',
  shouldHavePermissions(['VIEW_ALL', 'MAINTENANCE_RECORD']),
  async (req, res) => {
    try {
      const maintenanceRecords = await MaintenanceRecord.findAll();

      res.status(200).json(maintenanceRecords);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.get(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['VIEW', 'MAINTENANCE_RECORD', ':params.id']),
  async (req, res) => {
    try {
      const maintenanceRecord = await MaintenanceRecord.findByPk(req.params.id);

      if (maintenanceRecord) {
        res.status(200).json(maintenanceRecord);
      } else {
        res.status(404).json({ error: 'Maintenance Record not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.put(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['UPDATE', 'MAINTENANCE_RECORD', ':params.id']),
  shouldConfer(MaintenanceRecord),
  async (req, res) => {
    try {
      const maintenanceRecord = await MaintenanceRecord.findByPk(req.params.id);

      if (maintenanceRecord) {
        await maintenanceRecord.update(req.body);
        res.status(200).json(maintenanceRecord);
      } else {
        res.status(404).json({ error: 'Maintenance Record not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

router.delete(
  '/:id',
  shouldBeUUID('params.id'),
  shouldHavePermissions(['DELETE', 'MAINTENANCE_RECORD', ':params.id']),
  async (req, res) => {
    try {
      const maintenanceRecord = await MaintenanceRecord.findByPk(req.params.id);

      if (maintenanceRecord) {
        await maintenanceRecord.destroy();
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Maintenance Record not found' });
      }
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
