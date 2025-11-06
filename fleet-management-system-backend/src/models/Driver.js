const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class Driver extends Model {
  static validator = Joi.object({
    phoneNumber: Joi.string().required().messages({
      'string.base': 'Phone Number must be a string',
      'string.empty': 'Phone Number is required',
      'any.required': 'Phone Number is required',
    }),
    gender: Joi.string().valid('Male', 'Female', 'Others').required().messages({
      'string.base': 'Gender must be a string',
      'any.only': 'Gender must be one of [Male, Female, Others]',
      'any.required': 'Gender is required',
    }),
    dateOfBirth: Joi.date().required().messages({
      'date.base': 'Date of Birth must be a valid date',
      'any.required': 'Date of Birth is required',
    }),
    dateOfJoining: Joi.date().required().messages({
      'date.base': 'Date of Joining must be a valid date',
      'any.required': 'Date of Joining is required',
    }),
    license: Joi.object({
      number: Joi.string().required().messages({
        'string.base': 'License number must be a string',
        'string.empty': 'License number is required',
        'any.required': 'License number is required',
      }),
      issuedOn: Joi.date().required().messages({
        'date.base': 'License issued date must be a valid date',
        'any.required': 'License issued date is required',
      }),
      expiresOn: Joi.date().required().messages({
        'date.base': 'License expiration date must be a valid date',
        'any.required': 'License expiration date is required',
      }),
    })
      .required()
      .messages({
        'object.base': 'License information must be an object',
        'any.required': 'License information is required',
      }),
    emergencyContact: Joi.object({
      name: Joi.string().required().messages({
        'string.base': 'Emergency contact name must be a string',
        'string.empty': 'Emergency contact name is required',
        'any.required': 'Emergency contact name is required',
      }),
      phoneNumber: Joi.string().required().messages({
        'string.base': 'Emergency contact phone number must be a string',
        'string.empty': 'Emergency contact phone number is required',
        'any.required': 'Emergency contact phone number is required',
      }),
      relationship: Joi.string().required().messages({
        'string.base': 'Emergency contact relationship must be a string',
        'string.empty': 'Emergency contact relationship is required',
        'any.required': 'Emergency contact relationship is required',
      }),
    })
      .required()
      .messages({
        'object.base': 'Emergency Contact must be an object',
        'any.required': 'Emergency Contact is required',
      }),
    kyc: Joi.array()
      .items(
        Joi.object({
          documentType: Joi.string().required().messages({
            'string.base': 'KYC document type must be a string',
            'string.empty': 'KYC document type is required',
            'any.required': 'KYC document type is required',
          }),
          documentNumber: Joi.string().required().messages({
            'string.base': 'KYC document number must be a string',
            'string.empty': 'KYC document number is required',
            'any.required': 'KYC document number is required',
          }),
        })
      )
      .required()
      .messages({
        'array.base': 'KYC must be an array of objects',
        'any.required': 'KYC is required',
      }),
  }).unknown(true);

  static initModel(sequelize) {
    Driver.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          defaultValue: DataTypes.UUIDV4,
        },
        phoneNumber: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        gender: {
          type: DataTypes.ENUM('Male', 'Female', 'Others'),
          allowNull: false,
        },
        dateOfBirth: {
          type: DataTypes.DATEONLY,
          allowNull: false,
        },
        dateOfJoining: {
          type: DataTypes.DATEONLY,
          allowNull: false,
        },
        license: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        emergencyContact: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        kyc: {
          type: DataTypes.ARRAY(DataTypes.JSONB),
          allowNull: false,
          defaultValue: [],
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
      }
    );

    Driver.addHook('beforeCreate', (instance) => {
      const { error } = Driver.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    Driver.addHook('beforeUpdate', (instance) => {
      const { error } = Driver.validator.validate(instance);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return Driver;
  }
}

module.exports = Driver;
