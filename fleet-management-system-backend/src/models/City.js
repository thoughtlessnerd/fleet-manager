const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class City extends Model {
  static validator = Joi.object({
    name: Joi.string().required().messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'any.required': 'Name is required',
    }),
    emissionNorms: Joi.string()
      .valid('BS1', 'BS2', 'BS3', 'BS4', 'BS5', 'BS6', 'BS7', 'Other')
      .required()
      .messages({
        'string.base': 'Emission Norms must be a string',
        'any.only':
          'Emission Norms must be one of [BS1, BS2, BS3, BS4, BS5, BS6, BS7, Other]',
        'any.required': 'Emission Norms is required',
      }),
  }).unknown(true);

  static initModel(sequelize) {
    City.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        emissionNorms: {
          type: DataTypes.ENUM(
            'BS1',
            'BS2',
            'BS3',
            'BS4',
            'BS5',
            'BS6',
            'BS7',
            'Other'
          ),
          allowNull: false,
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
      }
    );

    City.addHook('beforeCreate', (instance) => {
      const { error } = City.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    City.addHook('beforeUpdate', (instance) => {
      const { error } = City.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return City;
  }
}

module.exports = City;
