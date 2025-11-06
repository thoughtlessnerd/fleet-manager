import axios from 'axios';

export const getOperations = () => axios.get('/hubs');

export const getOperationById = (id) => axios.get(`/hubs/${id}`);

export const createOperation = (operation) => axios.post(`/hubs`, operation);

export const updateOperation = (operation) => axios.put(`/hubs/${operation.id}`, operation);

export const deleteOperation = (id) => axios.delete(`/hubs/${id}`);

// for now we use localstorage to store the data

// export const getOperations = () => {
//   const operations = JSON.parse(localStorage.getItem('operations')) || [];
//   return new Promise((resolve) => {
//     resolve(operations);
//   });
// };

// export const getOperationById = (id) => {
//   const operations = JSON.parse(localStorage.getItem('operations')) || [];
//   return new Promise((resolve) => {
//     resolve(operations.find((operation) => operation.id === id));
//   });
// };

// export const createOperation = (operation) => {
//   const operations = JSON.parse(localStorage.getItem('operations')) || [];
//   operation.id = operations.length + 1;
//   operations.push(operation);
//   localStorage.setItem('operations', JSON.stringify(operations));
//   return new Promise((resolve) => {
//     resolve(operation);
//   });
// };

// export const updateOperation = (operation) => {
//   const operations = JSON.parse(localStorage.getItem('operations')) || [];
//   const index = operations.findIndex((o) => o.id === operation.id);
//   operations[index] = operation;
//   localStorage.setItem('operations', JSON.stringify(operations));
//   return new Promise((resolve) => {
//     resolve(operation);
//   });
// };

// export const deleteOperation = (id) => {
//   const operations = JSON.parse(localStorage.getItem('operations')) || [];
//   const index = operations.findIndex((o) => o.id === id);
//   operations.splice(index, 1);
//   localStorage.setItem('operations', JSON.stringify(operations));
//   return new Promise((resolve) => {
//     resolve();
//   });
// };
