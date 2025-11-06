const BaseIdentityService = require('./BaseIdentityService');

class PermissionsService extends BaseIdentityService {
  constructor() {
    super('permission');
  }

  async checkPermission(action, resource, objectId, token) {
    try {
      const { data } = await this.client.get('/check', {
        params: {
          action,
          resource,
          objectId,
        },
        headers: {
          Authorization: token,
        },
      });

      return data;
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      throw new Error('User not authenticated');
    }
  }
}

module.exports = new PermissionsService();
