import { makeAutoObservable } from 'mobx';

import {
  getOperations,
  getOperationById,
  createOperation,
  updateOperation,
  deleteOperation,
} from '@/api/operation.js';

import Operation from './Operation.js';

class OperationStore {
  operationsMap = new Map();

  isLoading = false;

  constructor() {
    makeAutoObservable(this);
  }

  fetchOperations = async () => {
    this.isLoading = true;
    const response = await getOperations();

    // console.log(response.data);

    this.isLoading = false;
    const operations = response.data.map((data) => new Operation(data));

    operations.forEach((operation) => this.operationsMap.set(operation.id, operation));
  };

  async fetchOperationById(id) {
    const response = await getOperationById(id);
    const operation = new Operation(response);

    this.operationsMap.set(operation.id, operation);
  }

  async addOperation(operationData) {
    const response = await createOperation([operationData]);
    const operation = new Operation(response);

    this.operationsMap.set(operation.id, operation);
  }

  async editOperation(operationData) {
    await updateOperation(operationData);
    const operation = new Operation(operationData);

    this.operationsMap.set(operation.id, operation);
  }

  async removeOperation(id) {
    await deleteOperation(id);
    this.operationsMap.delete(id);
  }

  get operations() {
    return Array.from(this.operationsMap.values());
  }

  createNewOperation() {
    return new Operation({});
  }
}

const operationStore = new OperationStore();

export default operationStore;
