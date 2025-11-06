import axios from 'axios';

export const getVehicles = () => axios.get('/vehicles');

export const getVehicleById = (id) => axios.get(`/vehicles/${id}`);

export const createVehicle = (vehicle) => axios.post(`/vehicles`, vehicle);

export const updateVehicle = (vehicle) => axios.put(`/vehicles/${vehicle.id}`, vehicle);

export const deleteVehicle = (id) => axios.delete(`/vehicles/${id}`);

// localstorage
// export const getVehicles = () => {
//   const vehicles = JSON.parse(localStorage.getItem('vehicles'));
//   return { data: vehicles };
// };

// export const getVehicleById = (id) => {
//   const vehicles = JSON.parse(localStorage.getItem('vehicles'));
//   const vehicle = vehicles.find((v) => v.id === id);
//   return { data: vehicle };
// };

// export const createVehicle = (vehicle) => {
//   const vehicles = JSON.parse(localStorage.getItem('vehicles'));
//   vehicles.push(vehicle);
//   localStorage.setItem('vehicles', JSON.stringify(vehicles));
//   return { data: vehicle };
// };

// export const updateVehicle = (vehicle) => {
//   const vehicles = JSON.parse(localStorage.getItem('vehicles'));
//   const index = vehicles.findIndex((v) => v.id === vehicle.id);
//   vehicles[index] = vehicle;
//   localStorage.setItem('vehicles', JSON.stringify(vehicles));
// };

// export const deleteVehicle = (id) => {
//   const vehicles = JSON.parse(localStorage.getItem('vehicles'));
//   const index = vehicles.findIndex((v) => v.id === id);
//   vehicles.splice(index, 1);
//   localStorage.setItem('vehicles', JSON.stringify(vehicles));
// };
