import {
  Button,
  InputAdornment,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { Search, Add } from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OperationTable from './OperationTable';
import { useStores } from '@/contexts/StoresContext.jsx';
import { useEffect } from 'react';
import ClientTable from './ClientTable';

function ClientDashboard() {
  const [view, setView] = useState('Client');
  const navigate = useNavigate();

  useEffect(() => {
    if (view == 'Operation') navigate('/operations');
  }, [view]);

  return (
    <Stack direction="column" spacing={4}>
      <Stack fullWidth direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={2} alignItems="center">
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
              value="Operation"
            >
              Operation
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
              value="Client"
            >
              Client
            </ToggleButton>
          </ToggleButtonGroup>
          <TextField
            placeholder="Operation ID, Vehicle ID, Status"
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
        </Stack>

        <Button
          variant="contained"
          color="primary"
          sx={{
            borderRadius: '0.5rem',
          }}
          onClick={() => {
            navigate('/operations/client/add');
          }}
          startIcon={<Add />}
        >
          Add Client
        </Button>
      </Stack>
      <ClientTable />
    </Stack>
  );
}

export default ClientDashboard;
