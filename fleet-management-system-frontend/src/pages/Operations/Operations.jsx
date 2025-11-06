import { Box, Typography } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import OperationDashboard from './OperationsDashboard';
import OperationsWizard from './OperationsWizard/OperationsWizard';
import ClientDashboard from './ClientDashboard';
import ClientWizard from './ClientWizard/ClientWizard';

function Operations() {
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Operation
      </Typography>

      <Routes>
        <Route path="/" element={<OperationDashboard />} />
        <Route path="/add" element={<OperationsWizard />} />
        <Route path="/client" element={<ClientDashboard />} />
        <Route path="/client/add" element={<ClientWizard />} />
      </Routes>
    </Box>
  );
}

export default Operations;
