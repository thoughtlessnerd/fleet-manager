const { DataTypes, Model } = require('sequelize');
const Joi = require('joi');

class Vehicle extends Model {
  static validator = Joi.object({
    vin: Joi.string()
      .length(17)
      .regex(/^[a-zA-Z0-9]*$/)
      .required()
      .messages({
        'string.base': 'VIN must be a string',
        'string.empty': 'VIN is required',
        'string.length': 'VIN must be exactly 17 characters',
        'string.pattern.base': 'VIN must contain only alphanumeric characters',
        'any.required': 'VIN is required',
      })
      .example('1HGCM82633A004352'),
    type: Joi.string()
      .valid('Bus', 'Auto', 'Truck', 'Van', 'Car', 'Other')
      .required()
      .messages({
        'string.base': 'Type must be a string',
        'any.only': 'Invalid type value',
        'any.required': 'Type is required',
      })
      .example('Car'),
    registration: Joi.object({
      trNumber: Joi.string().optional().messages({
        'string.base': 'TR Number must be a string',
      }),
      trDate: Joi.date().max('now').optional().messages({
        'date.base': 'TR Date must be a valid date',
        'date.max': 'TR Date cannot be in the future',
      }),
      trDocuments: Joi.array().items(Joi.string()).optional().messages({
        'array.base': 'TR Documents must be an array of strings',
      }),
      ownerName: Joi.string().optional().messages({
        'string.base': 'Owner Name must be a string',
      }),
      date: Joi.date().max('now').optional().messages({
        'date.base': 'Date must be a valid date',
        'date.max': 'Date cannot be in the future',
      }),
      expiryDate: Joi.date().min('now').optional().messages({
        'date.base': 'Expiry Date must be a valid date',
        'date.min': 'Expiry Date cannot be in the past',
      }),
      rcDocuments: Joi.array().items(Joi.string()).optional().messages({
        'array.base': 'RC Documents must be an array of strings',
      }),
    })
      .required()
      .default({})
      .messages({
        'object.base': 'Registration must be an object',
        'any.required': 'Registration is required',
      }),
    battery: Joi.object({
      chargeType: Joi.string()
        .valid('AC', 'DC')
        .required()
        .messages({
          'string.base': 'Charge Type must be a string',
          'any.only': 'Invalid charge type value',
          'any.required': 'Charge Type is required',
        })
        .example('AC'),
      manufacturer: Joi.string()
        .required()
        .messages({
          'string.base': 'Manufacturer must be a string',
          'any.required': 'Manufacturer is required',
        })
        .example('Tesla'),
      capacity: Joi.number().optional().messages({
        'number.base': 'Capacity must be a number',
      }),
      fuelCellPower: Joi.number().optional().messages({
        'number.base': 'Fuel Cell Power must be a number',
      }),
      chargingPower: Joi.number().optional().messages({
        'number.base': 'Charging Power must be a number',
      }),
      manufacturingDate: Joi.date().max('now').optional().messages({
        'date.base': 'Manufacturing Date must be a valid date',
        'date.max': 'Manufacturing Date cannot be in the future',
      }),
      id: Joi.string().optional().messages({
        'string.base': 'ID must be a string',
      }),
    })
      .required()
      .default({})
      .messages({
        'object.base': 'Battery must be an object',
        'any.required': 'Battery is required',
      }),
    specifications: Joi.object({
      engineType: Joi.string()
        .valid('Ice Engine', 'Electric', 'Hybrid')
        .required()
        .messages({
          'string.base': 'Engine Type must be a string',
          'any.only': 'Invalid engine type value',
          'any.required': 'Engine Type is required',
        })
        .example('Electric'),
      fuelType: Joi.string()
        .valid(
          'Compressed Hydrogen/Hydrogen',
          'Diesel',
          'Electric',
          'Hybrid',
          'Petrol'
        )
        .required()
        .messages({
          'string.base': 'Fuel Type must be a string',
          'any.only': 'Invalid fuel type value',
          'any.required': 'Fuel Type is required',
        })
        .example('Electric'),
      fuelCapacity: Joi.number().optional().messages({
        'number.base': 'Fuel Capacity must be a number',
      }),
      gearBox: Joi.string()
        .valid('Manual', 'Automatic', 'Semi-Automatic')
        .optional()
        .messages({
          'string.base': 'Gear Box must be a string',
          'any.only': 'Invalid gear box value',
        }),
      seatingCapacity: Joi.number().optional().messages({
        'number.base': 'Seating Capacity must be a number',
      }),
      length: Joi.number().optional().messages({
        'number.base': 'Length must be a number',
      }),
      height: Joi.number().optional().messages({
        'number.base': 'Height must be a number',
      }),
      width: Joi.number().optional().messages({
        'number.base': 'Width must be a number',
      }),
      groundClearance: Joi.number().optional().messages({
        'number.base': 'Ground Clearance must be a number',
      }),
      wheelBase: Joi.number().optional().messages({
        'number.base': 'Wheel Base must be a number',
      }),
    })
      .required()
      .default({})
      .messages({
        'object.base': 'Specifications must be an object',
        'any.required': 'Specifications are required',
      }),
    insurance: Joi.object({
      companyName: Joi.string().optional().messages({
        'string.base': 'Company Name must be a string',
      }),
      policyNumber: Joi.string().optional().messages({
        'string.base': 'Policy Number must be a string',
      }),
      validTill: Joi.date().min('now').optional().messages({
        'date.base': 'Valid Till must be a valid date',
        'date.min': 'Valid Till cannot be in the past',
      }),
      document: Joi.array().items(Joi.string()).optional().messages({
        'array.base': 'Document must be an array of strings',
      }),
    })
      .required()
      .default({})
      .messages({
        'object.base': 'Insurance must be an object',
        'any.required': 'Insurance is required',
      }),
    vts: Joi.object({
      imei: Joi.string()
        .required()
        .messages({
          'string.base': 'IMEI must be a string',
          'any.required': 'IMEI is required',
        })
        .example('123456789012345'),
      vendor: Joi.string()
        .required()
        .messages({
          'string.base': 'Vendor must be a string',
          'any.required': 'Vendor is required',
        })
        .example('XYZ Corp'),
      deviceType: Joi.string()
        .required()
        .messages({
          'string.base': 'Device Type must be a string',
          'any.required': 'Device Type is required',
        })
        .example('GPS Tracker'),
    })
      .required()
      .default({})
      .messages({
        'object.base': 'VTS must be an object',
        'any.required': 'VTS is required',
      }),
    clientId: Joi.string()
      .uuid()
      .required()
      .messages({
        'string.base': 'Client ID must be a string',
        'any.required': 'Client ID is required',
        'string.guid': 'Client ID must be a valid UUID',
      })
      .example('123e4567-e89b-12d3-a456-426614174000'),
    licensePlate: Joi.string()
      .required()
      .messages({
        'string.base': 'License Plate must be a string',
        'any.required': 'License Plate is required',
      })
      .example('ABC-1234'),
    id: Joi.string().uuid().optional().messages({
      'string.base': 'ID must be a string',
      'string.guid': 'ID must be a valid UUID',
    }),
  }).unknown(true);

  static initModel(sequelize) {
    Vehicle.init(
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          defaultValue: DataTypes.UUIDV4,
        },
        vin: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        type: {
          type: DataTypes.ENUM('Bus', 'Auto', 'Truck', 'Van', 'Car', 'Other'),
          allowNull: false,
        },
        registration: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        battery: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        specifications: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        insurance: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
        clientId: {
          type: DataTypes.UUID,
          allowNull: false,
        },
        licensePlate: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
        },
        vts: {
          type: DataTypes.JSONB,
          allowNull: false,
          defaultValue: {},
        },
      },
      {
        sequelize,
        paranoid: true,
        timestamps: true,
        indexes: [
          {
            fields: ['clientId', 'vin', 'deletedAt'],
            unique: true,
          },
        ],
      }
    );

    Vehicle.addHook('beforeCreate', (vehicle) => {
      const { error } = Vehicle.validator.validate(vehicle);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    Vehicle.addHook('beforeUpdate', (vehicle) => {
      const { error } = Vehicle.validator.validate(vehicle);

      if (error) {
        throw new Error('Validation error: ' + error.message);
      }
    });

    return Vehicle;
  }
}

module.exports = Vehicle;
