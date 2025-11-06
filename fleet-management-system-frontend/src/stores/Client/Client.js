import { makeAutoObservable } from 'mobx';

class Client {
  id = null;

  name = '';

  constructor(operationData) {
    Object.assign(this, operationData);
    // makeAutoObservable(this);
  }

  setProperty(key, value) {
    this[key] = value;
  }
}

export default Client;
