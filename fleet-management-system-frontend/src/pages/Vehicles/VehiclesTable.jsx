import { Chip, Link, Typography } from '@mui/material';
import { useEffect } from 'react';
import InfoTable from '@/components/InfoTable';
import { useStores } from '@/contexts/StoresContext.jsx';
import { useState } from 'react';

const columns = ['Vehicle ID', 'Vehicle Types', 'OEM', 'Model', 'Year', 'License Plate', 'Status'];

function VehiclesTable() {
  const { vehicleStore } = useStores();
  const [vehicles, setVehicles] = useState([]);

  const statusCategory = {
    'On Trip': 'success',
    Idle: 'warning',
    Offline: 'error',
  };

  useEffect(() => {
    vehicleStore.fetchVehicles().then(() => {
      const newVehicles = vehicleStore.vehicles.map((vehicle) => [
        vehicle.id,
        vehicle.type, // Vehicle Type field - modify depending on actual field name
        vehicle.OEM, // OEM field - modify depending on actual field name
        vehicle.model, // Model field - modify depending on actual field name
        new Date(vehicle.createdAt).getFullYear(),
        vehicle.licensePlate, // License Plate field - modify depending on actual field name
        'Idle', // Assuming status is not provided in the object, set it to 'Idle'
      ]);

      setVehicles(newVehicles);
    });
  }, [vehicleStore]);

  // const vehicles = vehicleStore.vehicles.map((vehicle) => [
  //   vehicle.id,
  //   vehicle.type, // Vehicle Type field - modify depending on actual field name
  //   vehicle.OEM, // OEM field - modify depending on actual field name
  //   vehicle.model, // Model field - modify depending on actual field name
  //   new Date(vehicle.createdAt).getFullYear(),
  //   vehicle.licensePlate, // License Plate field - modify depending on actual field name
  //   'Idle', // Assuming status is not provided in the object, set it to 'Idle'
  // ]);

  const mappedVehicles = vehicles.map((vehicle) =>
    vehicle.map((data, index) => {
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
      if (columns[index] === 'Vehicle ID') {
        return (
          <Typography
            variant="body1"
            sx={{ fontWeight: 'bold', textDecoration: 'underline', color: 'primary.main' }}
          >
            <Link href={`/vehicles/${data}`}>{data}</Link>
          </Typography>
        );
      }

      return <Typography variant="body1">{data}</Typography>;
    })
  );

  return (
    <InfoTable
      columns={columns}
      filterableColumns={['Vehicle Types', 'OEM', 'Model']}
      sortableColumns={['Vehicle ID', 'Year']}
      data={mappedVehicles}
    />
  );
}

export default VehiclesTable;
