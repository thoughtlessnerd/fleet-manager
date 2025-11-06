const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class Trip extends Model {
  static validator = Joi.object({
    status: Joi.string()
      .valid(
        'Not assigned',
        'Assigned',
        'In Progress',
        'Delayed',
        'Cancelled',
        'Complete'
      )
      .required()
      .messages({
        'string.base': 'Status must be a string',
        'any.only':
          'Status must be one of [Not assigned, Assigned, In Progress, Delayed, Cancelled, Complete]',
        'string.empty': 'Status is required',
        'any.required': 'Status is required',
      }),
    priority: Joi.string().valid('High', 'Medium', 'Low').required().messages({
      'string.base': 'Priority must be a string',
      'any.only': 'Priority must be one of [High, Medium, Low]',
      'string.empty': 'Priority is required',
      'any.required': 'Priority is required',
    }),
    documents: Joi.object().required().messages({
      'object.base': 'Documents must be an object',
      'any.required': 'Documents are required',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    Trip.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
        },
        status: {
          type: DataTypes.ENUM(
            'Not assigned',
            'Assigned',
            'In Progress',
            'Delayed',
            'Cancelled',
            'Complete'
          ),
          allowNull: false,
          defaultValue: 'Not assigned',
        },
        priority: {
          type: DataTypes.ENUM('High', 'Medium', 'Low'),
          allowNull: false,
          defaultValue: 'Medium',
        },
        documents: {
          type: DataTypes.JSON,
          allowNull: false,
          defaultValue: {},
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
      }
    );

    Trip.addHook('beforeCreate', (instance) => {
      const { error } = Trip.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    Trip.addHook('beforeUpdate', (instance) => {
      const { error } = Trip.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return Trip;
  }
}

module.exports = Trip;
