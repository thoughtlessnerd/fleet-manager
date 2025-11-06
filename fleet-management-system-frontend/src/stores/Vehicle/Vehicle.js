import { extendObservable, makeAutoObservable } from 'mobx';

function flattenObject(obj, parentKey = '', separator = '.') {
  let result = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = parentKey ? `${parentKey}${separator}${key}` : key;

      // If the value is an object and not null, recurse
      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        Object.assign(result, flattenObject(obj[key], newKey, separator));
      } else {
        result[newKey] = obj[key];
      }
    }
  }

  return result;
}

class Vehicle {
  id = null;

  name = '';

  constructor(vehicleData) {
    extendObservable(this, flattenObject(vehicleData));

    // makeAutoObservable(this);
  }

  setProperty(key, value) {
    this[key] = value;
  }
}

export default Vehicle;
