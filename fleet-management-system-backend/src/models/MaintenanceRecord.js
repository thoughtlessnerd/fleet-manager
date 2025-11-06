const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class MaintenanceRecord extends Model {
  static validator = Joi.object({
    date: Joi.date().required().messages({
      'date.base': 'Date must be a valid date',
      'any.required': 'Date is required',
    }),
    reports: Joi.array().items(Joi.binary()).messages({
      'array.base': 'Reports must be an array of binary data',
    }),
    tasks: Joi.array().items(Joi.string()).messages({
      'array.base': 'Tasks must be an array of strings',
      'string.base': 'Each task must be a string',
    }),
    warrantyInformation: Joi.object().messages({
      'object.base': 'Warranty Information must be an object',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    MaintenanceRecord.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          allowNull: false,
          defaultValue: DataTypes.UUIDV4,
        },
        date: {
          type: DataTypes.DATE,
          defaultValue: DataTypes.NOW,
        },
        reports: {
          type: DataTypes.ARRAY(DataTypes.BLOB),
          defaultValue: [],
        },
        tasks: {
          type: DataTypes.ARRAY(DataTypes.STRING),
        },
        warrantyInformation: {
          type: DataTypes.JSONB,
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
      }
    );

    MaintenanceRecord.addHook('beforeCreate', (instance) => {
      const { error } = MaintenanceRecord.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    MaintenanceRecord.addHook('beforeUpdate', (instance) => {
      const { error } = MaintenanceRecord.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return MaintenanceRecord;
  }
}

module.exports = MaintenanceRecord;
