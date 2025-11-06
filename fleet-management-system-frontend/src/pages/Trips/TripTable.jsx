import { Chip, Typography } from '@mui/material';
import { useEffect } from 'react';
import InfoTable from '@/components/InfoTable';
import { useStores } from '@/contexts/StoresContext.jsx';
import { observer } from 'mobx-react';

const columns = [
  'Trip ID',
  'Trip Date',
  'Vehicle Type',
  'Driver Name',
  'Vehicle',
  'Priority',
  'Status',
];

function TripTable() {
  const { tripStore } = useStores();

  const statusCategory = {
    Assigned: 'main',
    Ongoing: 'warning',
    'Not Assigned': 'warning',
    Cancelled: 'error',
  };

  const priorityCategory = {
    High: 'error',
    Medium: 'warning',
    Low: 'success',
  };

  useEffect(() => {
    tripStore.fetchTrips();
  }, [tripStore]);

  console.log(tripStore.trips);

  const trips = tripStore.trips.map((trip) => [
    trip.id,
    new Date(trip['Trip Start Date']).toDateString(),
    trip['Vehicle Type'],
    trip['Driver Name'],
    trip['Vehicle'],
    trip['Trip Priority'],
    'Not Assigned', // Assuming status is not provided in the object, set it to 'Not Assigned'
  ]);

  const mappedTrips = trips.map((trip) =>
    trip.map((data, index) => {
      if (columns[index] === 'Status') {
        return (
          <Chip
            sx={{
              textTransform: 'capitalize',
              borderRadius: '0.5rem',
              width: '100%',
              backgroundColor: `primary.${statusCategory[data]}Light`,
              color: `primary.${statusCategory[data]}`,
            }}
            label={data}
          />
        );
      }

      if (columns[index] === 'Priority') {
        return (
          <Typography
            variant="body1"
            sx={{
              color: `primary.${priorityCategory[data]}`,
              fontWeight: 'bold',
            }}
          >
            {data}
          </Typography>
        );
      }

      if (columns[index] === 'Trip ID') {
        return (
          <Typography
            variant="body1"
            sx={{ fontWeight: 'bold', textDecoration: 'underline', color: 'primary.main' }}
          >
            {data}
          </Typography>
        );
      }

      return <Typography variant="body1">{data}</Typography>;
    })
  );

  return (
    <InfoTable
      columns={columns}
      filterableColumns={['Vehicle Type', 'Driver Name', 'Vehicle']}
      sortableColumns={['Trip ID', 'Trip Date']}
      data={mappedTrips}
    />
  );
}

export default observer(TripTable);
