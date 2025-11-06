import { makeAutoObservable, runInAction } from 'mobx';
import {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from '@/api/vehicle.js';
import Vehicle from './Vehicle.js';

class VehicleStore {
  vehiclesMap = new Map();
  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  fetchVehicles = async () => {
    this.isLoading = true; // This change will be tracked properly
    try {
      const response = await getVehicles();
      const vehicles = response.data.map((data) => new Vehicle(data));

      // Ensure observable modifications are done inside runInAction
      runInAction(() => {
        this.vehiclesMap.clear(); // Clear vehiclesMap inside an action
        vehicles.forEach((vehicle) => this.vehiclesMap.set(vehicle.id, vehicle)); // Add vehicles
        this.isLoading = false; // Set loading to false after fetching
      });
    } catch (error) {
      runInAction(() => {
        this.isLoading = false; // Set loading to false even in case of an error
      });
      console.error('Failed to fetch vehicles', error);
    }
  };

  fetchVehicleById = async (id) => {
    try {
      const response = await getVehicleById(id);
      const vehicle = new Vehicle(response.data);

      runInAction(() => {
        this.vehiclesMap.set(vehicle.id, vehicle); // Add fetched vehicle inside an action
      });
    } catch (error) {
      console.error('Failed to fetch vehicle by ID', error);
    }
  };

  addVehicle = async (vehicleData) => {
    try {
      const response = await createVehicle([vehicleData]);
      const vehicle = new Vehicle(response.data);

      runInAction(() => {
        this.vehiclesMap.set(vehicle.id, vehicle); // Add created vehicle inside an action
      });
    } catch (error) {
      console.error('Failed to add vehicle', error);
    }
  };

  editVehicle = async (vehicleData) => {
    try {
      await updateVehicle(vehicleData);
      const vehicle = new Vehicle(vehicleData);

      runInAction(() => {
        this.vehiclesMap.set(vehicle.id, vehicle); // Update vehicle inside an action
      });
    } catch (error) {
      console.error('Failed to edit vehicle', error);
    }
  };

  removeVehicle = async (id) => {
    try {
      await deleteVehicle(id);

      runInAction(() => {
        this.vehiclesMap.delete(id); // Remove vehicle inside an action
      });
    } catch (error) {
      console.error('Failed to remove vehicle', error);
    }
  };

  get vehicles() {
    return Array.from(this.vehiclesMap.values());
  }
}

const vehicleStore = new VehicleStore();
export default vehicleStore;
