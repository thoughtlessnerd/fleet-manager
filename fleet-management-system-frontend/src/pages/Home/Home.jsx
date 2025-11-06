import { Route, Routes } from 'react-router-dom';
import { Box, CssBaseline } from '@mui/material';
import Sidebar from '@/components/Sidebar';
import BreadcrumbsComponent from '@/components/BreadcrumbsComponent';
import Dashboard from '@/pages/Dashboard';
import Vehicles from '@/pages/Vehicles/Vehicles';
import Logout from '@/pages/Auth/Logout.jsx';
import useRequestProgressBar from '@/hooks/useRequestProgressBar.js';
import SignedInGlobalConfiguration from '../../config/SignedInGlobalConfiguration.jsx';
import Trips from '../Trips/Trips.jsx';
import Operations from '../Operations/Operations.jsx';

function Home() {
  useRequestProgressBar();

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <BreadcrumbsComponent />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/vehicles/*" element={<Vehicles />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/trips/*" element={<Trips />} />
          <Route path="/operations/*" element={<Operations />} />
        </Routes>
      </Box>
      <SignedInGlobalConfiguration />
    </Box>
  );
}

export default Home;
