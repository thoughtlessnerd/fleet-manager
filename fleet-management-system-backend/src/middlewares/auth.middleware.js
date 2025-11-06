const userIdentityService = require('../services/identity/userIdentity.service');

module.exports.isUserAuthenticated = async (req, res, next) => {
  try {
    req.user = await userIdentityService.getUser(req.headers.authorization);
    req.userToken = req.headers.authorization;

    next();
  } catch (error) {
    res.status(401).send('Authentication is required!');
  }
};
