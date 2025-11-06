const PermissionsService = require('../services/identity/permissions.service');
const _ = require('lodash');

module.exports.shouldHavePermissions =
  (...permissions) =>
  async (req, res, next) => {
    // TODO: Implement bulk permission check in Identity Service
    if (!Array.isArray(permissions)) {
      throw new Error(
        `${permissions} is not an array. Permission must be an array`
      );
    }

    for (const permission of permissions) {
      if (!Array.isArray(permission)) {
        throw new Error(`${permission} is not an array`);
      }

      let [action, resource, objectId] = permission;

      if (!action) {
        throw new Error(`${action} is not a valid action for permission check`);
      }

      if (
        objectId &&
        (objectId.startsWith(':params.') ||
          objectId.endsWith(':query.') ||
          objectId.endsWith(':body.'))
      ) {
        objectId = _.get(req, objectId.replace(':', ''));
      }

      try {
        console.log(
          {
            action,
            resource,
            objectId,
          },
          req.userToken
        );
        const hasPermission = await PermissionsService.checkPermission(
          action,
          resource,
          objectId,
          req.userToken
        );

        if (!hasPermission) {
          return res
            .status(403)
            .send('You do not have permission to access this resource!');
        }
        // eslint-disable-next-line no-unused-vars
      } catch (error) {
        return res
          .status(403)
          .send('You do not have permission to access this resource!');
      }
    }
    next();
  };
