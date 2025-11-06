const sequelize = require('../database');
const Vehicle = require('./Vehicle');
const OEM = require('./OEM');
const VehicleModel = require('./VehicleModel');
const MaintenanceRecord = require('./MaintenanceRecord');
const Trip = require('./Trip');
const Hub = require('./Hub');
const City = require('./City');
const Driver = require('./Driver');
const Country = require('./Country');

Vehicle.initModel(sequelize);
OEM.initModel(sequelize);
VehicleModel.initModel(sequelize);
MaintenanceRecord.initModel(sequelize);
Trip.initModel(sequelize);
Hub.initModel(sequelize);
City.initModel(sequelize);
Driver.initModel(sequelize);
Country.initModel(sequelize);

Vehicle.hasOne(OEM, {
  as: 'OEM',
  foreignKey: 'vehiclesId',
});
Vehicle.hasOne(VehicleModel, {
  as: 'model',
  foreignKey: 'vehiclesId',
});

Vehicle.hasMany(MaintenanceRecord, {
  as: 'maintanceRecords',
  foreignKey: 'vehiclesId',
});

VehicleModel.belongsTo(OEM, {
  as: 'OEM',
  foreignKey: 'OEMId',
});
MaintenanceRecord.belongsTo(Vehicle, {
  as: 'vehicle',
  foreignKey: 'vehiclesId',
});
Trip.hasOne(City, {
  as: 'sourceCity',
  foreignKey: 'tripsId',
});
Trip.hasOne(City, {
  as: 'destinationCity',
  foreignKey: 'tripsId',
});
Trip.hasOne(Vehicle, {
  as: 'vehicle',
  foreignKey: 'tripsId',
});
Trip.hasOne(Driver, {
  as: 'driver',
  foreignKey: 'tripsId',
});

City.belongsTo(Country, {
  as: 'country',
  foreignKey: 'countriesId',
});

Driver.belongsTo(Country, {
  as: 'country',
  foreignKey: 'countriesId',
});

Driver.hasMany(Trip, {
  as: 'trips',
  foreignKey: 'driversId',
});
Country.hasMany(City, {
  as: 'cities',
  foreignKey: 'countriesId',
});
Country.hasMany(Driver, {
  as: 'drivers',
  foreignKey: 'countriesId',
});

module.exports = {
  Vehicle,
  OEM,
  VehicleModel,
  MaintenanceRecord,
  Trip,
  Hub,
  City,
  Driver,
  Country,
};

sequelize.sync();
