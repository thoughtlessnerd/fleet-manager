import Wizard from '@/components/Wizard';
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { createTrip } from '@/api/trip';
import { Stack } from '@mui/material';
import Map from '@/components/Map/Map';

const TripWizard = () => {
  const [submitted, setSubmitted] = useState(false);
  const tripWizSchema = {
    steps: 1,
    noStepper: true,
    schemas: [
      {
        sectionName: 'Trip Details',
        isPath: false,
        fields: {
          'Start Address': { type: 'string', required: true, placeholder: 'Enter Start Address' },
          'End Address': { type: 'string', required: true, placeholder: 'Enter End Address' },
          'Trip Start Date': { type: 'date', required: true },
          'Trip End Date': { type: 'date', required: true },
          'Vehicle Type': {
            type: 'select',
            options: [
              'SUV',
              'Flatbed Trucks',
              'Light Commercial Vehicles',
              'Specialty Vehicles',
              'Heavy-Duty Trucks',
            ],
            required: true,
          },
          'Trip Priority': {
            type: 'select',
            options: ['High', 'Medium', 'Low'],
            required: true,
          },
          Vehicle: { type: 'string', required: true, placeholder: 'Add Vehicle' },
          'Driver Name': { type: 'string', required: true, placeholder: 'Add Driver' },
        },
        format: [
          ['Start Address', 'End Address'],
          ['Trip Start Date', 'Trip End Date'],
          ['Vehicle Type', 'Trip Priority'],
          ['Vehicle', 'Driver Name'],
        ],
      },
    ],
  };

  const handleSubmit = (values) => {
    console.log(values);
    createTrip(values);
    sdk.alert.fire({
      icon: 'success',
      title: 'Trip Created',
    });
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
      <Wizard schema={tripWizSchema} onSubmit={handleSubmit} />
      <Map
        sx={{
          borderRadius: '0.5rem',
          margin: 0,
        }}
      />
      {submitted && <Navigate to="/trips" />}
    </Stack>
  );
};

export default TripWizard;
