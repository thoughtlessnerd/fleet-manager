const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');
const { add } = require('lodash');

class Hub extends Model {
  static validator = Joi.object({
    name: Joi.string().required().messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'any.required': 'Name is required',
    }),
    country: Joi.string().required().messages({
      'string.base': 'Country must be a string',
      'string.empty': 'Country is required',
      'any.required': 'Country is required',
    }),
    state: Joi.string().required().messages({
      'string.base': 'State must be a string',
      'string.empty': 'State is required',
      'any.required': 'State is required',
    }),
    city: Joi.string().required().messages({
      'string.base': 'City must be a string',
      'string.empty': 'City is required',
      'any.required': 'City is required',
    }),
    addressLine1: Joi.string().required().messages({
      'string.base': 'Address line 1 must be a string',
      'string.empty': 'Address line 1 is required',
      'any.required': 'Address line 1 is required',
    }),
    addressLine2: Joi.string().allow(null, '').messages({
      'string.base': 'Address line 2 must be a string',
    }),
    postalCode: Joi.string().required().messages({
      'string.base': 'Postal code must be a string',
      'string.empty': 'Postal code is required',
      'any.required': 'Postal code is required',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    Hub.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          defaultValue: DataTypes.UUIDV4,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        country: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        state: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        city: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        addressLine1: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        addressLine2: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        postalCode: {
          type: DataTypes.STRING,
          allowNull: false,
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
      }
    );

    Hub.addHook('beforeCreate', (instance) => {
      const { error } = Hub.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    Hub.addHook('beforeUpdate', (instance) => {
      const { error } = Hub.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return Hub;
  }
}

module.exports = Hub;
