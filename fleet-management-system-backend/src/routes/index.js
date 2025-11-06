const express = require('express');
const { isUserAuthenticated } = require('../middlewares/auth.middleware');

const router = express.Router();

router.use('*', isUserAuthenticated);

router.use('/cities', require('../controllers/city.controller'));
router.use('/countries', require('../controllers/country.controller'));
router.use('/drivers', require('../controllers/driver.controller'));
router.use('/hubs', require('../controllers/hub.controller'));
router.use(
  '/maintenance-records',
  require('../controllers/maintenanceRecord.controller')
);
router.use('/oem', require('../controllers/oem.controller'));
router.use('/trips', require('../controllers/trip.controller'));
router.use('/vehicles', require('../controllers/vehicle.controller'));
router.use(
  '/vehicle-models',
  require('../controllers/vehicleModel.controller')
);
router.use('/maps', require('../controllers/maps.controller'));

module.exports = router;
