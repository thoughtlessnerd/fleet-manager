const cloneDeep = require('lodash/cloneDeep');
const Joi = require('joi');
const _ = require('lodash');

const validate = (_schemas) => (req, res, next) => {
  const schemas = cloneDeep(_schemas);
  const options = { abortEarly: false };

  for (const key in schemas) {
    if (Object.hasOwn(schemas, key)) {
      if (!schemas[key]?.validate) {
        schemas[key] = Joi.object(schemas[key]);
      }
    }
  }

  const validationErrors = ['params', 'query', 'body'].reduce((errors, key) => {
    if (schemas[key]) {
      const { error, value } = schemas[key].validate(req[key], options);

      if (error) {
        error.details.forEach((detail) => {
          delete detail.context;
          delete detail.type;
        });

        errors[key] = [...(errors[key] || []), ...error.details];
      }

      req[key] = value;
    }

    return errors;
  }, {});

  if (Object.values(validationErrors).some(({ length }) => length > 0)) {
    return res.status(400).json({ error: validationErrors });
  }

  next();
};

const shouldBeUUID = (...paths) => {
  const idSchema = Joi.string()
    .uuid()
    .required()
    .messages({
      'string.base': 'ID must be a valid UUID string',
      'string.empty': 'ID is required',
      'any.required': 'ID is required',
    })
    .example('123e4567-e89b-12d3-a456-426614174000');

  const schemas = {};

  for (const path of paths) {
    _.set(schemas, path, idSchema);
  }

  return validate(schemas);
};

const shouldBeNumericID = (...paths) => {
  const idSchema = Joi.number()
    .integer()
    .positive()
    .required()
    .messages({
      'number.base': 'ID must be a number',
      'number.integer': 'ID must be an integer',
      'number.positive': 'ID must be a positive number',
      'any.required': 'ID is required',
    })
    .example(1);

  const schemas = {};

  for (const path of paths) {
    _.set(schemas, path, idSchema);
  }

  return validate(schemas);
};

const shouldConfer = (model) =>
  validate({
    body: model.propertySchema,
  });

module.exports = {
  validate,
  shouldBeUUID,
  shouldConfer,
  shouldBeNumericID,
};
