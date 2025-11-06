import { makeAutoObservable } from 'mobx';

import {
  getClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
} from '@/api/client.js';

import Client from './Client.js';

class ClientStore {
  clientsMap = new Map();

  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  fetchClients = async () => {
    this.isLoading = true;
    const response = await getClients();

    // console.log(response.data);

    this.isLoading = false;
    const clients = response.map((data) => new Client(data));

    clients.forEach((client) => this.clientsMap.set(client.id, client));
  };

  async fetchClientById(id) {
    const response = await getClientById(id);
    const client = new Client(response);

    this.clientsMap.set(client.id, client);
  }

  async addClient(clientData) {
    const response = await createClient(clientData);
    const client = new Client(response);

    this.clientsMap.set(client.id, client);
  }

  async editClient(clientData) {
    await updateClient(clientData);
    const client = new Client(clientData);

    this.clientsMap.set(client.id, client);
  }

  async removeClient(id) {
    await deleteClient(id);
    this.clientsMap.delete(id);
  }

  get clients() {
    return Array.from(this.clientsMap.values());
  }

  createNewClient() {
    return new Client({});
  }
}

const clientStore = new ClientStore();

export default clientStore;
