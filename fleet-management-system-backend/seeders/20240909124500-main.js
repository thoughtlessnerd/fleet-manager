const sequelize = require('../src/database');
const {
  City,
  Country,
  Driver,
  Hub,
  MaintenanceRecord,
  OEM,
  Trip,
  Vehicle,
  VehicleModel,
} = require('../src/models');

const seed = async () => {
  try {
    await sequelize.sync({ force: true });

    const usa = await Country.create({ code: 'USA' });
    const can = await Country.create({ code: 'CAN' });
    const newYork = await City.create({
      name: 'New York',
      emissionNorms: 'BS3',
    });
    const toronto = await City.create({
      name: 'Toronto',
      emissionNorms: 'BS4',
    });

    const driver1 = await Driver.create({
      phoneNumber: '1234567890',
      gender: 'Male',
      dateOfBirth: '1985-05-15',
      dateOfJoining: '2020-01-01',
      license: { number: 'ABC123', expiry: '2025-05-15' },
      emergencyContact: {
        name: 'Jane Doe',
        relation: 'Wife',
        phone: '0987654321',
      },
      kyc: [{ document: 'ID', number: 'XYZ123' }],
    });
    const driver2 = await Driver.create({
      phoneNumber: '0987654321',
      gender: 'Female',
      dateOfBirth: '1990-07-20',
      dateOfJoining: '2021-03-01',
      license: { number: 'DEF456', expiry: '2026-07-20' },
      emergencyContact: {
        name: 'John Doe',
        relation: 'Husband',
        phone: '1234567890',
      },
      kyc: [{ document: 'Passport', number: 'PQR456' }],
    });

    const hub1 = await Hub.create();
    const hub2 = await Hub.create();

    const maintenanceRecord1 = await MaintenanceRecord.create({
      reports: [Buffer.from('Report 1')],
      tasks: ['Task 1', 'Task 2'],
      warrantyInformation: { warrantyId: 'W123', validTill: '2024-12-31' },
    });

    const maintenanceRecord2 = await MaintenanceRecord.create({
      reports: [Buffer.from('Report 2')],
      tasks: ['Task 3', 'Task 4'],
      warrantyInformation: { warrantyId: 'W456', validTill: '2025-12-31' },
    });

    const oem1 = await OEM.create();
    const oem2 = await OEM.create();

    const trip1 = await Trip.create({
      status: 'Assigned',
      priority: 'High',
      documents: { doc1: 'Value1' },
    });

    const trip2 = await Trip.create({
      status: 'In Progress',
      priority: 'Medium',
      documents: { doc2: 'Value2' },
    });

    const vehicle1 = await Vehicle.create({
      vin: '1HGCM82633A123456',
      type: 'Car',
      registration: { regNumber: 'REG123', state: 'NY' },
      battery: { capacity: '50kWh', type: 'Lithium' },
      specifications: { color: 'Red', seats: 5 },
      insurance: { policy: 'INS123', validTill: '2023-12-31' },
      clientId: 'Client1',
      licensePlate: 'ABC-123',
      vts: { device: 'GPS123', installedOn: '2022-01-01' },
    });

    const vehicle2 = await Vehicle.create({
      vin: '1HGCM82633A654321',
      type: 'Bus',
      registration: { regNumber: 'REG456', state: 'CA' },
      battery: { capacity: '100kWh', type: 'Nickel' },
      specifications: { color: 'Blue', seats: 40 },
      insurance: { policy: 'INS456', validTill: '2024-12-31' },
      clientId: 'Client2',
      licensePlate: 'DEF-456',
      vts: { device: 'GPS456', installedOn: '2023-01-01' },
    });

    const vehicleModel1 = await VehicleModel.create();
    const vehicleModel2 = await VehicleModel.create();

    console.log('Seeding successful');
  } catch (err) {
    console.error('Seeding error: ', err);
  } finally {
    await sequelize.close();
  }
};

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await seed();
  },
};
