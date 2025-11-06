import { makeAutoObservable, runInAction } from 'mobx';
import { getTrips, getTripById, createTrip, updateTrip, deleteTrip } from '@/api/trip';

import Trip from './Trip.js';

class TripStore {
  tripsMap = new Map();
  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  fetchTrips = async () => {
    this.isLoading = true; // This change will be tracked properly
    try {
      const response = await getTrips();
      const trips = response.map((data) => new Trip(data));

      // Ensure observable modifications are done inside runInAction
      runInAction(() => {
        this.tripsMap.clear(); // Clear tripsMap inside an action
        trips.forEach((trip) => this.tripsMap.set(trip.id, trip)); // Add trips
        this.isLoading = false; // Set loading to false after fetching
      });
    } catch (error) {
      runInAction(() => {
        this.isLoading = false; // Set loading to false even in case of an error
      });
      console.error('Failed to fetch trips', error);
    }
  };

  fetchTripById = async (id) => {
    try {
      const response = await getTripById(id);
      const trip = new Trip(response);

      runInAction(() => {
        this.tripsMap.set(trip.id, trip); // Add fetched trip inside an action
      });
    } catch (error) {
      console.error('Failed to fetch trip by ID', error);
    }
  };

  addTrip = async (tripData) => {
    try {
      const response = await createTrip([tripData]);
      const trip = new Trip(response);

      runInAction(() => {
        this.tripsMap.set(trip.id, trip); // Add created trip inside an action
      });
    } catch (error) {
      console.error('Failed to add trip', error);
    }
  };

  editTrip = async (tripData) => {
    try {
      await updateTrip(tripData);
      const trip = new Trip(tripData);

      runInAction(() => {
        this.tripsMap.set(trip.id, trip); // Update trip inside an action
      });
    } catch (error) {
      console.error('Failed to edit trip', error);
    }
  };

  removeTrip = async (id) => {
    try {
      await deleteTrip(id);

      runInAction(() => {
        this.tripsMap.delete(id); // Remove trip inside an action
      });
    } catch (error) {
      console.error('Failed to remove trip', error);
    }
  };

  get trips() {
    return Array.from(this.tripsMap.values());
  }
}

const tripStore = new TripStore();

export default tripStore;
