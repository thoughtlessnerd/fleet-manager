module.exports.missingRouteHandler = (req, res, next) => {
  res.status(404);

  console.info(`Missing Route: ${req.originalUrl}`);

  next('Not Found');
};
