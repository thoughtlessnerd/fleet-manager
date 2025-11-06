import Wizard from '@/components/Wizard';
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Stack } from '@mui/material';
import Map from '@/components/Map/Map';
import { createOperation } from '@/api/operation';
import operationStore from '@/stores/Operation/OperationStore';
import { Country, State } from 'country-state-city';
import { useEffect } from 'react';
import clientStore from '@/stores/Client/ClientStore';

const ClientWizard = () => {
  const [submitted, setSubmitted] = useState(false);
  const [mapLocation, setMapLocation] = useState({});
  const [operations, setOperations] = useState([]);

  useEffect(() => {
    operationStore.fetchOperations().then(() => {
      setOperations(operationStore.operations);
    });
  }, []);

  const operationsWizSchema = {
    steps: 1,
    noStepper: true,
    schemas: [
      {
        sectionName: 'Client Details',
        isPath: false,
        fields: {
          name: {
            type: 'string',
            label: 'Client Name',
            required: true,
            placeholder: 'Enter Operation Name',
          },
          operation: {
            type: 'select',
            label: 'Map Operation',
            required: true,
            placeholder: 'Select Operation',
            options: operations.map((operation) => operation.name),
          },
          contact: {
            type: 'string',
            label: 'Contact Person Name',
            placeholder: 'Enter Contact Person Name',
          },
          email: {
            type: 'string',
            label: 'Email ID',
            placeholder: 'Enter Email ID',
          },
          contactNumber: {
            type: 'string',
            label: 'Contact Number',
            placeholder: 'Enter Contact Number',
          },
          addressLine1: {
            type: 'string',
            label: 'Address Line 1',
            placeholder: 'Enter Address Line 1',
          },
          addressLine2: {
            type: 'string',
            label: 'Address Line 2',
            placeholder: 'Enter Address Line 2',
          },
          postalCode: {
            type: 'string',
            label: 'Postal Code',
            placeholder: 'Enter Postal Code',
          },
        },
        format: [
          ['name', 'operation'],
          ['contact', 'email', 'contactNumber'],
          ['addressLine1', 'addressLine2'],
          ['postalCode'],
        ],
      },
    ],
  };

  const handleSubmit = (values) => {
    clientStore.addClient(values);
    sdk.alert.fire({ icon: 'success', title: 'Client Added Successfully' });
    setSubmitted(true);
  };

  return (
    <Stack
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 4,
      }}
    >
      <Wizard
        defaultValues={{
          name: '',
          country: mapLocation.address
            ? mapLocation.address?.countryCode + ' - ' + mapLocation.address?.country
            : '',
          state: mapLocation.address
            ? mapLocation.address?.countrySubdivisionCode +
              ' - ' +
              mapLocation.address?.countrySubdivision
            : '',
          city: mapLocation.address?.countrySecondarySubdivision || '',
          addressLine1: mapLocation.address?.freeformAddress || '',
          addressLine2: '',
          postalCode: mapLocation.address?.postalCode || '',
        }}
        schema={operationsWizSchema}
        onSubmit={handleSubmit}
      />
      {submitted && <Navigate to="/operations/client" />}
    </Stack>
  );
};

export default ClientWizard;
