// eslint-disable-next-line no-unused-vars
module.exports.errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode);

  return typeof err === 'string'
    ? res.send(err)
    : res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? '' : err.stack,
      });
};
