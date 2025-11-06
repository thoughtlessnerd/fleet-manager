import { extendObservable } from 'mobx';

function flattenObject(obj, parentKey = '', separator = '.') {
  let result = {};

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = parentKey ? `${parentKey}${separator}${key}` : key;

      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        Object.assign(result, flattenObject(obj[key], newKey, separator));
      } else {
        result[newKey] = obj[key];
      }
    }
  }

  return result;
}

class Operation {
  id = null;

  name = '';

  constructor(operationData) {
    extendObservable(this, flattenObject(operationData));
  }

  setProperty(key, value) {
    this[key] = value;
  }
}

export default Operation;
