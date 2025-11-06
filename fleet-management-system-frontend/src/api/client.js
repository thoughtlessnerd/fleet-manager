import { v4 as uuidv4 } from 'uuid';

export const getClients = () => {
  const clients = JSON.parse(localStorage.getItem('clients')) || [];
  return new Promise((resolve) => {
    resolve(clients);
  });
};

export const getClientById = (id) => {
  const clients = JSON.parse(localStorage.getItem('clients')) || [];
  return new Promise((resolve) => {
    resolve(clients.find((client) => client.id === id));
  });
};

export const createClient = (client) => {
  const clients = JSON.parse(localStorage.getItem('clients')) || [];
  client.id = uuidv4();
  clients.push(client);
  localStorage.setItem('clients', JSON.stringify(clients));
  return new Promise((resolve) => {
    resolve(client);
  });
};

export const updateClient = (client) => {
  const clients = JSON.parse(localStorage.getItem('clients')) || [];
  const index = clients.findIndex((o) => o.id === client.id);
  clients[index] = client;
  localStorage.setItem('clients', JSON.stringify(clients));
  return new Promise((resolve) => {
    resolve(client);
  });
};

export const deleteClient = (id) => {
  const clients = JSON.parse(localStorage.getItem('clients')) || [];
  const index = clients.findIndex((o) => o.id === id);
  clients.splice(index, 1);
  localStorage.setItem('clients', JSON.stringify(clients));
  return new Promise((resolve) => {
    resolve();
  });
};
