import {
  Button,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  AirlineStopsOutlined,
  CalendarMonthRounded,
  TimeToLeaveOutlined,
  TimeToLeaveTwoTone,
  Warning,
  Search,
  Add,
  Refresh,
} from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoadingButton } from '@mui/lab';
import { observer } from 'mobx-react';
import InfoCard from '@/components/InfoCard';
import TripTable from './TripTable';
import { useStores } from '@/contexts/StoresContext.jsx';

function TripDashboard() {
  const [view, setView] = useState('Tab view');
  const navigate = useNavigate();
  const { tripStore } = useStores();

  return (
    <Stack direction="column" spacing={4}>
      <Stack direction="row" spacing={2}>
        <InfoCard
          caption="Total Trips"
          icon={<TimeToLeaveOutlined />}
          info={tripStore.trips.length}
        />
        <InfoCard
          caption="Assigned Trips"
          icon={<TimeToLeaveTwoTone />}
          info={tripStore.trips.length}
        />
        <InfoCard caption="Ongoing Trips" icon={<AirlineStopsOutlined />} info="360" />
        <InfoCard caption="Cancelled Trips" icon={<CalendarMonthRounded />} info="150" />
        <InfoCard caption="Critical Alerts" icon={<Warning />} info="310" />
      </Stack>
      <Stack fullWidth direction="row" alignItems="center" justifyContent="space-between">
        <TextField
          placeholder="Trip ID, Vehicle ID, Status"
          variant="outlined"
          size="small"
          sx={{
            backgroundColor: 'primary.gray',
            borderRadius: '0.5rem',
            '& .MuiInputBase-input::placeholder': {
              color: 'primary.textDark',
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderRadius: '0.5rem',
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            },
          }}
        />

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: '0.5rem',
            }}
            onClick={() => {
              navigate('/trips/add');
            }}
            startIcon={<Add />}
          >
            Add Trip
          </Button>
          <LoadingButton
            variant="outlined"
            color="primary"
            sx={{
              borderRadius: '0.5rem',
            }}
            loadingIndicator={<CircularProgress size={24} />}
            startIcon={<Refresh />}
            loading={tripStore.isLoading}
            onClick={tripStore.fetchTrips}
          >
            Refresh
          </LoadingButton>
          <ToggleButtonGroup exclusive value={view} onChange={(event, newView) => setView(newView)}>
            <ToggleButton
              sx={{
                borderRadius: '0.5rem',
                backgroundColor: 'primary.gray',
                color: 'primary.textDark',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.white',
                },
              }}
              value="Tab view"
            >
              Tab view
            </ToggleButton>
            <ToggleButton
              sx={{
                borderRadius: '0.5rem',
                backgroundColor: 'primary.gray',
                color: 'primary.textDark',
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.white',
                },
              }}
              value="Map view"
            >
              Map view
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Stack>
      <TripTable />
    </Stack>
  );
}

export default observer(TripDashboard);
