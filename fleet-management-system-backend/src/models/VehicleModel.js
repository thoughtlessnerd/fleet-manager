const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class VehicleModel extends Model {
  static validator = Joi.object({
    name: Joi.string().required().messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'any.required': 'Name is required',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    VehicleModel.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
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

    VehicleModel.addHook('beforeCreate', (instance) => {
      const { error } = VehicleModel.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    VehicleModel.addHook('beforeUpdate', (instance) => {
      const { error } = VehicleModel.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return VehicleModel;
  }
}

module.exports = VehicleModel;
