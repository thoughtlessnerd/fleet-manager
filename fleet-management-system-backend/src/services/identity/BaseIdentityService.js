const axios = require('axios');

module.exports = class BaseIdentityService {
  constructor(resourceName) {
    this.client = axios.create({
      baseURL: `${process.env.IDENTITY_API}/${resourceName}`,
    });
  }
};
