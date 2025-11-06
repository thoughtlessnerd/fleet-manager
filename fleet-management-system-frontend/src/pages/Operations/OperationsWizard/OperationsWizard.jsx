import Wizard from '@/components/Wizard';
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Stack } from '@mui/material';
import Map from '@/components/Map/Map';
import { createOperation } from '@/api/operation';
import operationStore from '@/stores/Operation/OperationStore';
import { Country, State } from 'country-state-city';
import { useEffect } from 'react';

const OperationsWizard = () => {
  const [submitted, setSubmitted] = useState(false);
  const [mapLocation, setMapLocation] = useState({});
  const operationsWizSchema = {
    steps: 1,
    noStepper: true,
    schemas: [
      {
        sectionName: 'Operation Details',
        isPath: false,
        fields: {
          name: {
            type: 'string',
            label: 'Operation Name',
            required: true,
            placeholder: 'Enter Operation Name',
          },
          country: {
            type: 'select',
            label: 'Country',
            required: true,
            placeholder: 'Enter Country',
            options: Country.getAllCountries().map(
              (country) => country.isoCode + ' - ' + country.name
            ),
          },
          state: {
            type: 'select',
            label: 'State',
            placeholder: 'Enter State',
            getOptions: (values) => {
              if (values.country) {
                console.log('values.country', values.country.split(' - ')[0]);
                return State.getStatesOfCountry(values.country.split(' - ')[0]).map((state) => {
                  return state.isoCode + ' - ' + state.name;
                });
              }
              return [];
            },
          },
          city: {
            type: 'string',
            label: 'City',
            placeholder: 'Enter City',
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
          ['name', 'country'],
          ['state', 'city'],
          ['addressLine1', 'addressLine2'],
          ['postalCode'],
        ],
      },
    ],
  };

  const handleSubmit = (values) => {
    // console.log(values);
    operationStore.addOperation(values);
    sdk.alert.fire({ icon: 'success', title: 'Operation Added Successfully' });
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
      <Map
        sx={{
          borderRadius: '0.5rem',
          margin: 0,
        }}
        onPositionChange={(position) => {
          if (position.address) setMapLocation(position);
        }}
      />
      {submitted && <Navigate to="/operations" />}
    </Stack>
  );
};

export default OperationsWizard;
