import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import Wizard from '@/components/Wizard';
import { useStores } from '@/contexts/StoresContext.jsx';
import { Country } from 'country-state-city';
import operationStore from '@/stores/Operation/OperationStore';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import clientStore from '@/stores/Client/ClientStore';
import { observer } from 'mobx-react';

function VehicleWizard() {
  const { vehicleStore } = useStores();
  const [submitted, setSubmitted] = useState(false);
  const { id } = useParams();
  const [vehicle, setVehicle] = useState(null);

  useEffect(() => {
    operationStore.fetchOperations();

    clientStore.fetchClients();

    if (id) {
      vehicleStore.fetchVehicleById(id).then(() => {
        setVehicle(vehicleStore.vehicles[0]);
      });
    }
  }, [vehicleStore, operationStore, clientStore, id]);

  const vehicleWizSchema = {
    steps: 3,
    schemas: [
      {
        sectionName: 'General Details',
        isPath: false,
        fields: {
          vin: { label: 'VIN', type: 'string', required: true, placeholder: 'Enter VIN' },
          vts: {
            label: 'VTS IMEI Number / Device IMEI',
            type: 'string',
            required: true,
            placeholder: 'Enter any one IMEI',
          },
          OEM: {
            label: 'OEM',
            type: 'string',
            required: true,
            disabled: id ? true : false,
            placeholder: 'Enter OEM',
          },
          model: {
            label: 'Make and Model',
            type: 'string',
            disabled: id ? true : false,
            required: true,
            placeholder: 'Enter Make and Model',
          },
          manufactureDate: {
            label: 'Manufacture Date',
            type: 'date',
            disabled: id ? true : false,
            required: true,
          },
          licensePlate: {
            label: 'License Plate',
            type: 'string',
            required: true,
            placeholder: 'Enter License No.',
          },
          type: {
            label: 'Vehicle Type',
            type: 'select',
            options: ['Bus', 'Auto', 'Truck', 'Van', 'Car', 'Other'],
            required: true,
          },
          powertrainType: {
            label: 'Powertrain Type',
            type: 'select',
            options: ['Ice Engine', 'Electric', 'Hybrid'],
            required: true,
          },
          front: {
            label: 'Front Side',
            type: 'image',
            // required: true,
          },
          back: {
            label: 'Back Side',
            type: 'image',
            // required: true,
          },
          left: {
            label: 'Left Side',
            type: 'image',
            // required: true,
          },
          right: {
            label: 'Right Side',
            type: 'image',
            // required: true,
          },
        },
        format: [
          ['vin', 'vts'],
          ['OEM', 'model'],
          ['manufactureDate', 'licensePlate'],
          ['type', 'powertrainType'],
          ['front', 'back', 'left', 'right'],
        ],
      },
      {
        sectionName: 'Specification',
        isPath: true,
        fields: {
          motorNumber: {
            label: 'Motor Number',
            type: 'string',
            placeholder: 'Enter Motor Number',
            showIf: {
              powertrainType: 'Electric',
            },
          },
          manufacturer: {
            label: 'Manufacturer',
            type: 'string',
            placeholder: 'Enter Manufacturer',
            showIf: {
              powertrainType: 'Electric',
            },
          },
          batteryManufactureDate: {
            label: 'Battery Manufacture Date',
            type: 'date',
            showIf: { powertrainType: 'Electric' },
          },
          batteryId: {
            label: 'Battery ID',
            type: 'string',
            placeholder: 'Enter Battery ID',
            showIf: {
              powertrainType: 'Electric',
            },
          },
          batteryCapacity: {
            label: 'Battery Capacity',
            type: 'string',
            placeholder: 'Enter Battery Capacity in KWh',
            showIf: {
              powertrainType: 'Electric',
            },
          },
          fullCellPower: {
            label: 'Fuel Cell Power',
            type: 'string',
            placeholder: 'Enter Fuel Cell Power in KW',
            showIf: {
              powertrainType: 'Electric',
            },
          },
          chargeType: {
            label: 'Charge Type in Amp',
            type: 'select',
            options: ['AC', 'DC'],
            showIf: { powertrainType: 'Electric' },
          },
          chargePower: {
            label: 'Charging Power (AC/DC) in Kw',
            type: 'string',
            placeholder: 'Enter Charging Power in Kw',
            showIf: { 'Powertrain Type': 'Electric' },
          },
          fuelCapacity: {
            label: 'Fuel Capacity',
            type: 'string',
            placeholder: 'Enter Fuel Capacity in Litres',
            showIf: { powertrainType: 'ICE' },
          },
          gearbox: {
            label: 'Gearbox',
            type: 'string',
            placeholder: 'Enter Gearbox',
            showIf: { powertrainType: 'ICE' },
          },
          engineNumber: {
            label: 'Engine Number',
            type: 'string',
            placeholder: 'Enter Engine Number',
            showIf: { powertrainType: 'ICE' },
          },
          vehicleWeight: {
            label: 'Vehicle Weight in Tonnes',
            type: 'select',
            options: ['1', '2', '3', '4', '5'],
          },
          loadCapacity: {
            label: 'Load Carrying Capacity (CGS)',
            type: 'string',
            placeholder: 'Enter Carrying Capacity',
          },
        },
        format: [
          ['motorNumber', 'manufacturer'],
          ['batteryManufactureDate', 'batteryId'],
          ['batteryCapacity', 'fullCellPower'],
          ['chargeInAmp', 'chargePower'],
          ['fuelCapacity', 'gearbox'],
          ['engineNumber', 'vehicleWeight'],
          ['loadCapacity'],
        ],
      },
      {
        sectionName: 'Map to Operations',
        isPath: false,
        fields: {
          country: {
            label: 'Country',
            type: 'select',
            options: Country.getAllCountries().map(
              (country) => `${country.isoCode} - ${country.name}`
            ),
            required: true,
          },
          city: {
            label: 'City',
            type: 'text',
            placeholder: 'Enter City',
          },
          hub: {
            label: 'Hub',
            type: 'select',
            options: operationStore.operations.map((operation) => operation.name),
          },
          clientId: {
            label: 'Client',
            type: 'select',
            options: clientStore.clients.map((client) => client.id),
          },
          emission: {
            label: 'Emission Norms',
            type: 'select',
            options: ['BS1', 'BS2', 'BS3', 'BS4', 'BS5', 'BS6', 'BS7', 'Other'],
          },
        },
        format: [['country', 'city'], ['hub', 'clientId'], ['emission']],
      },
    ],
  };

  return (
    <>
      <Wizard
        defaultValues={
          id
            ? {
                vin: vehicle?.vin,
                vts: vehicle?.['vts.imei'],
                OEM: vehicle?.OEM,
                model: vehicle?.model,
                manufactureDate: vehicle?.createdAt,
                licensePlate: vehicle?.licensePlate,
                type: vehicle?.type,
                powertrainType: vehicle?.['specifications.engineType'],
                front: null,
                motorNumber: vehicle?.['specifications.motorNumber'],
                manufacturer: vehicle?.['specifications.manufacturer'],
                batteryManufactureDate: vehicle?.['battery.manufacturingDate'],
                batteryId: vehicle?.['battery.id'],
                batteryCapacity: vehicle?.['battery.capacity'],
                fullCellPower: vehicle?.['battery.fuelCellPower'],
                chargeType: vehicle?.['battery.chargeType'],
                chargePower: vehicle?.['battery.chargingPower'],
                fuelCapacity: vehicle?.['specifications.fuelCapacity'],
                gearbox: vehicle?.['specifications.gearBox'],
                engineNumber: vehicle?.['specifications.engineNumber'],
                vehicleWeight: vehicle?.['specifications.seatingCapacity'],
                loadCapacity: vehicle?.['specifications.loadCapacity'],
                country: vehicle?.country,
                city: vehicle?.city,
                hub: vehicle?.hub,
                clientId: vehicle?.clientId,
                emission: vehicle?.emission,
              }
            : null
        }
        // disabledFields={id ? ['OEM', 'model', 'manufactureDate'] : []}
        schema={vehicleWizSchema}
        onSubmit={(values) => {
          console.log('asd values:', values);
          // const data = {
          //   vin: values.vin || vehicle?.vin || (Math.random() * 100000000000000000).toString(),
          //   type: values.type || vehicle?.type || 'Car',
          //   registration: {
          //     trNumber: values.trNumber || vehicle?.trNumber || 'TR123456',
          //     trDate: values.trDate || vehicle?.trDate || '2023-01-01',
          //     trDocuments: values.trDocuments ||
          //       vehicle?.trDocuments || ['path/to/trDoc1.pdf', 'path/to/trDoc2.jpg'],
          //     ownerName: values.ownerName || vehicle?.ownerName || 'John Doe',
          //     date: values.date || vehicle?.date || '2023-01-10',
          //     expiryDate: values.expiryDate || vehicle?.expiryDate || '2025-01-10',
          //     rcDocuments: values.rcDocuments ||
          //       vehicle?.rcDocuments || ['path/to/rcDoc1.pdf', 'path/to/rcDoc2.jpg'],
          //   },
          //   battery: {
          //     chargeType: values.chargeType || vehicle?.chargeType || 'AC',
          //     manufacturer: values.manufacturer || vehicle?.manufacturer || 'Exide',
          //     capacity: values.capacity || vehicle?.capacity || 75,
          //     fuelCellPower: values.fuelCellPower || vehicle?.fuelCellPower || 150,
          //     chargingPower: values.chargingPower || vehicle?.chargingPower || 50,
          //     manufacturingDate:
          //       values.manufacturingDate || vehicle?.manufacturingDate || '2022-12-01',
          //     id: values.batteryId || vehicle?.batteryId || 'BAT123456',
          //   },
          //   specifications: {
          //     engineType: values.powertrainType || vehicle?.engineType || 'Hybrid',
          //     fuelType: values.fuelType || vehicle?.fuelType || 'Petrol',
          //     fuelCapacity: values.fuelCapacity || vehicle?.fuelCapacity || 45,
          //     gearBox: values.gearBox || vehicle?.gearBox || 'Automatic',
          //     seatingCapacity: values.seatingCapacity || vehicle?.seatingCapacity || 5,
          //     length: values.length || vehicle?.length || 4500,
          //     height: values.height || vehicle?.height || 1500,
          //     width: values.width || vehicle?.width || 1800,
          //     groundClearance: values.groundClearance || vehicle?.groundClearance || 200,
          //     wheelBase: values.wheelBase || vehicle?.wheelBase || 2700,
          //   },
          //   insurance: {
          //     companyName: values.insuranceCompanyName || vehicle?.companyName || 'XYZ Insurance',
          //     policyNumber: values.insurancePolicyNumber || vehicle?.policyNumber || 'POL123456',
          //     validTill: values.insuranceValidTill || vehicle?.validTill || '2024-12-31',
          //     document: values.insuranceDocument ||
          //       vehicle?.document || ['path/to/insuranceDoc1.pdf', 'path/to/insuranceDoc2.jpg'],
          //   },
          //   vts: {
          //     imei: values.vts || vehicle?.vts?.imei || '123456789012345',
          //     vendor: values.vtsVendor || vehicle?.vendor || 'Capte',
          //     deviceType: values.vtsDeviceType || vehicle?.deviceType || 'TFT100',
          //   },
          //   clientId:
          //     values.clientId || vehicle?.clientId || '550e8400-e29b-41d4-a716-446655440000',
          //   licensePlate: values.licensePlate || vehicle?.licensePlate || 'ABC1234$SDD',
          //   OEM: values.OEM || vehicle?.OEM || 'Honda',
          //   model: values.model || vehicle?.model || 'City',
          // };
          const data = {
            vin: values.vin || vehicle?.vin || (Math.random() * 100000000000000000).toString(),
            type: values.type || vehicle?.type || 'Car',
            'registration.trNumber':
              values.trNumber || vehicle?.['registration.trNumber'] || 'TR123456',
            'registration.trDate':
              values.trDate || vehicle?.['registration.trDate'] || '2023-01-01',
            'registration.trDocuments': values.trDocuments ||
              vehicle?.['registration.trDocuments'] || ['path/to/trDoc1.pdf', 'path/to/trDoc2.jpg'],
            'registration.ownerName':
              values.ownerName || vehicle?.['registration.ownerName'] || 'John Doe',
            'registration.date': values.date || vehicle?.['registration.date'] || '2023-01-10',
            'registration.expiryDate':
              values.expiryDate || vehicle?.['registration.expiryDate'] || '2025-01-10',
            'registration.rcDocuments': values.rcDocuments ||
              vehicle?.['registration.rcDocuments'] || ['path/to/rcDoc1.pdf', 'path/to/rcDoc2.jpg'],

            'battery.chargeType': values.chargeType || vehicle?.['battery.chargeType'] || 'AC',
            'battery.manufacturer':
              values.manufacturer || vehicle?.['battery.manufacturer'] || 'Exide',
            'battery.capacity': values.capacity || vehicle?.['battery.capacity'] || 75,
            'battery.fuelCellPower':
              values.fuelCellPower || vehicle?.['battery.fuelCellPower'] || 150,
            'battery.chargingPower':
              values.chargingPower || vehicle?.['battery.chargingPower'] || 50,
            'battery.manufacturingDate':
              values.manufacturingDate || vehicle?.['battery.manufacturingDate'] || '2022-12-01',
            'battery.id': values.batteryId || vehicle?.['battery.id'] || 'BAT123456',

            'specifications.engineType':
              values.powertrainType || vehicle?.['specifications.engineType'] || 'Hybrid',
            'specifications.fuelType':
              values.fuelType || vehicle?.['specifications.fuelType'] || 'Petrol',
            'specifications.fuelCapacity':
              values.fuelCapacity || vehicle?.['specifications.fuelCapacity'] || 45,
            'specifications.gearBox':
              values.gearBox || vehicle?.['specifications.gearBox'] || 'Automatic',
            'specifications.seatingCapacity':
              values.seatingCapacity || vehicle?.['specifications.seatingCapacity'] || 5,
            'specifications.length': values.length || vehicle?.['specifications.length'] || 4500,
            'specifications.height': values.height || vehicle?.['specifications.height'] || 1500,
            'specifications.width': values.width || vehicle?.['specifications.width'] || 1800,
            'specifications.groundClearance':
              values.groundClearance || vehicle?.['specifications.groundClearance'] || 200,
            'specifications.wheelBase':
              values.wheelBase || vehicle?.['specifications.wheelBase'] || 2700,

            'insurance.companyName':
              values.insuranceCompanyName || vehicle?.['insurance.companyName'] || 'XYZ Insurance',
            'insurance.policyNumber':
              values.insurancePolicyNumber || vehicle?.['insurance.policyNumber'] || 'POL123456',
            'insurance.validTill':
              values.insuranceValidTill || vehicle?.['insurance.validTill'] || '2024-12-31',
            'insurance.document': values.insuranceDocument ||
              vehicle?.['insurance.document'] || [
                'path/to/insuranceDoc1.pdf',
                'path/to/insuranceDoc2.jpg',
              ],

            'vts.imei': values.vts || vehicle?.['vts.imei'] || '123456789012345',
            'vts.vendor': values.vtsVendor || vehicle?.['vts.vendor'] || 'Capte',
            'vts.deviceType': values.vtsDeviceType || vehicle?.['vts.deviceType'] || 'TFT100',

            clientId:
              values.clientId || vehicle?.clientId || '550e8400-e29b-41d4-a716-446655440000',
            licensePlate: values.licensePlate || vehicle?.licensePlate || 'ABC1234$SDD',
            OEM: values.OEM || vehicle?.OEM || 'Honda',
            model: values.model || vehicle?.model || 'City',
          };

          if (!id)
            vehicleStore.addVehicle(data).then(() => {
              setSubmitted(true);
              sdk.alert.fire({ icon: 'success', title: 'Vehicle Added Successfully' });
            });
          if (id) {
            vehicleStore.editVehicle({ ...data, id: id }).then(() => {
              setSubmitted(true);
              sdk.alert.fire({ icon: 'success', title: 'Vehicle Updated Successfully' });
            });
          }
        }}
      />
      {submitted ? <Navigate to="/vehicles" /> : null}
    </>
  );
}

export default observer(VehicleWizard);
