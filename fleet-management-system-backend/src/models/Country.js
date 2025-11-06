const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class Country extends Model {
  static validator = Joi.object({
    id: Joi.string()
      .length(3)
      .required()
      .messages({
        'string.base': 'ID must be a string',
        'string.length': 'ID must be 3 characters long',
        'string.empty': 'ID is required',
        'any.required': 'ID is required',
      })
      .example('US'),
    name: Joi.string().required().messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'any.required': 'Name is required',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    Country.init(
      {
        id: {
          type: DataTypes.STRING(3),
          allowNull: false,
          primaryKey: true,
        },
        name: {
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

    Country.addHook('beforeCreate', (instance) => {
      const { error } = Country.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    Country.addHook('beforeUpdate', (instance) => {
      const { error } = Country.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return Country;
  }
}

module.exports = Country;
