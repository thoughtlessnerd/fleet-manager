import { Box, Typography } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import TripWizard from './TripWizard/TripWizard';
import TripDashboard from './TripDashboard';

function Trips() {
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Trips
      </Typography>

      <Routes>
        <Route path="/" element={<TripDashboard />} />
        <Route path="/add" element={<TripWizard />} />
      </Routes>
    </Box>
  );
}

export default Trips;
