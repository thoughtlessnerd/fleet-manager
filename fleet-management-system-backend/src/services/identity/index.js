const userIdentityService = require('./userIdentity.service');

module.exports = {
  userIdentityService,
  rbacService: userIdentityService,
};
