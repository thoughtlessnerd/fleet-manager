const { Vehicle } = require('../models');

class VehicleService {
  async createVehicle(vehicle) {
    return await Vehicle.create(vehicle);
  }

  async createVehicles(vehicles) {
    return await Vehicle.bulkCreate(vehicles);
  }

  async getVehicle(id) {
    return await Vehicle.findByPk(id);
  }

  async updateVehicle(id, vehicle) {
    return await Vehicle.findByPk(id).update(vehicle);
  }

  async deleteVehicle(id) {
    return await Vehicle.findByPk(id).destroy();
  }
}

module.exports = new VehicleService();
