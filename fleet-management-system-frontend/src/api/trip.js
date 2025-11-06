// import axios from 'axios';

// for now we use localstorage to store the data

export const getTrips = () => {
  const trips = JSON.parse(localStorage.getItem('trips')) || [];
  return new Promise((resolve) => {
    resolve(trips);
  });
};

export const getTripById = (id) => {
  const trips = JSON.parse(localStorage.getItem('trips')) || [];
  return new Promise((resolve) => {
    resolve(trips.find((trip) => trip.id === id));
  });
};

export const createTrip = (trip) => {
  const trips = JSON.parse(localStorage.getItem('trips')) || [];
  trip.id = trips.length + 1;
  trips.push(trip);
  localStorage.setItem('trips', JSON.stringify(trips));
  return new Promise((resolve) => {
    resolve(trip);
  });
};

export const updateTrip = (trip) => {
  const trips = JSON.parse(localStorage.getItem('trips')) || [];
  const index = trips.findIndex((t) => t.id === trip.id);
  trips[index] = trip;
  localStorage.setItem('trips', JSON.stringify(trips));
  return new Promise((resolve) => {
    resolve(trip);
  });
};

export const deleteTrip = (id) => {
  const trips = JSON.parse(localStorage.getItem('trips')) || [];
  const index = trips.findIndex((t) => t.id === id);
  trips.splice(index, 1);
  localStorage.setItem('trips', JSON.stringify(trips));
  return new Promise((resolve) => {
    resolve();
  });
};
