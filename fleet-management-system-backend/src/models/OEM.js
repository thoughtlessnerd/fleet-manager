const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class OEM extends Model {
  static propertySchema = {
    name: Joi.string().required().messages({
      'string.base': 'Name must be a string',
      'string.empty': 'Name is required',
      'any.required': 'Name is required',
    }),
  };

  static validator = Joi.object(OEM.propertySchema).unknown(true);

  static initModel(sequelize) {
    OEM.init(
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
        defaultScope: {
          attributes: {
            exclude: ['createdAt', 'updatedAt', 'deletedAt'],
          },
        },
      }
    );

    return OEM;
  }
}

module.exports = OEM;
