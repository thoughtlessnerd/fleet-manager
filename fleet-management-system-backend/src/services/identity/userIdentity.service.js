const BaseIdentityService = require('./BaseIdentityService');

class UserIdentityService extends BaseIdentityService {
  constructor() {
    super('user');
  }

  async getUser(token) {
    try {
      const { data } = await this.client.get('/profile', {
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

module.exports = new UserIdentityService();
