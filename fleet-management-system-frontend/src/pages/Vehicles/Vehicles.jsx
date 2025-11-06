import { Box, Typography } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import VehicleWizard from './VehicleWizard/VehicleWizard';
import VehicleDashboard from './VehicleDashboard';
import VehicleDetail from './VehicleDetail';
import { Navigate } from 'react-router-dom';

function Vehicles() {
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Vehicles
      </Typography>

      <Routes>
        <Route path="/" element={<VehicleDashboard />} />
        <Route path="/add" element={<VehicleWizard />} />
        <Route path="/:id" element={<VehicleDetail />} />
        <Route path="/edit" element={<Navigate to="/vehicles" />} />
        <Route path="/edit/:id" element={<VehicleWizard isEdit />} />
      </Routes>
    </Box>
  );
}

export default Vehicles;
