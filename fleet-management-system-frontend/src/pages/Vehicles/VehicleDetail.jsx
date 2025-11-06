import React from 'react';
import { useParams } from 'react-router-dom';
import { useStores } from '@/contexts/StoresContext';
import Details from '@/components/Details';
import { useEffect } from 'react';
import Tabs from '@/components/Tabs';
import { Stack, Button, ToggleButtonGroup, ToggleButton, Typography } from '@mui/material';
import InfoCard from '@/components/InfoCard';
import {
  TimeToLeaveOutlined,
  TimeToLeaveTwoTone,
  AirlineStopsOutlined,
  CalendarMonthRounded,
  Warning,
} from '@mui/icons-material';
import { DriveFileRenameOutline, ArrowDropDown } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const VehicleDetail = () => {
  const { id } = useParams();
  const { vehicleStore } = useStores();
  const [view, setView] = React.useState('Details');
  const [vehicle, setVehicle] = React.useState({});
  const navigate = useNavigate();

  useEffect(() => {
    vehicleStore.fetchVehicleById(id).then(() => {
      console.log(vehicleStore.vehicles[0]);
      setVehicle(vehicleStore.vehicles[0]);
    });
  }, [vehicleStore]);

  return (
    <Stack direction="column" spacing={4}>
      <Stack direction="row" spacing={2}>
        <InfoCard
          caption="Total Active Vehicles"
          icon={<TimeToLeaveOutlined />}
          info={vehicleStore.vehicles.length}
        />
        <InfoCard
          caption="Available Vehicles"
          icon={<TimeToLeaveTwoTone />}
          info={vehicleStore.vehicles.length}
        />
        <InfoCard caption="On Trip Vehicles" icon={<AirlineStopsOutlined />} info="360" />
        <InfoCard caption="Maintenance Vehicle" icon={<CalendarMonthRounded />} info="150" />
        <InfoCard caption="Critical Alerts" icon={<Warning />} info="310" />
      </Stack>
      <Stack fullWidth direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            color="primary"
            sx={{
              borderRadius: '0.5rem',
              boxShadow: '0 2px 4px 0 rgb(0 0 0 / 10%)',
            }}
          >
            Assign Trip
          </Button>
          <Button
            variant="outlined"
            color="primary"
            sx={{
              borderRadius: '0.5rem',
            }}
          >
            Vehicle Health
          </Button>

          <Button
            variant="contained"
            sx={{
              backgroundColor: 'primary.light',
              color: 'primary.main',
              borderRadius: '0.5rem',
              boxShadow: '0 2px 4px 0 rgb(0 0 0 / 10%)',
            }}
            onClick={() => {
              navigate(`/vehicles/edit/${id}`);
            }}
          >
            <DriveFileRenameOutline
              sx={{
                marginRight: '0.5rem',
                width: '1.2rem',
              }}
            />
            Edit
          </Button>
        </Stack>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            sx={{ borderRadius: '0.5rem', backgroundColor: 'primary.success' }}
            endIcon={<ArrowDropDown />}
          >
            Available
          </Button>
          <Button
            variant="outlined"
            color="error"
            sx={{
              backgroundColor: 'primary.errorLight',
              borderRadius: '0.5rem',
            }}
            endIcon={<ArrowDropDown />}
          >
            Deactivate
          </Button>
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
              value="Details"
            >
              Details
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
              value="Tracking"
            >
              Tracking
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Stack>
      <Tabs
        panels={[
          {
            label: 'Details',
            component: (
              <Stack direction="column" spacing={1}>
                <Details
                  colCount={5}
                  details={{
                    title: 'Vehicle Details',
                    data: {
                      VIN: vehicle.vin,
                      'Device IMEI': vehicle.vts?.imei,
                      OEM: vehicle.OEM,
                      'Model Name': vehicle.model,
                      'Model Year': new Date(vehicle.createdAt).getFullYear(),
                      'License Plate': vehicle.licensePlate,
                      'Vehicle Type': vehicle.type,
                      'Powertrain Type': vehicle.specifications?.engineType,
                    },
                  }}
                />
                <Details
                  colCount={5}
                  details={{
                    title: `Specifications (${vehicle.specifications?.engineType})`,
                    data: {
                      ...vehicle.specifications,
                    },
                  }}
                />
                <Details
                  colCount={5}
                  details={{
                    title: 'Map to Operations',
                    data: {
                      Country: '-',
                      City: '-',
                      Hub: '-',
                      'Emission Norms': '-',
                      Client: '-',
                    },
                  }}
                />
                <Details
                  colCount={5}
                  details={{
                    title: 'Insurance',
                    data: {
                      Provider: vehicle.insurance?.companyName,
                      Coverage: 'Full Coverage', // change this to actual coverage
                      'Policy Number': vehicle.insurance?.policyNumber,
                      'Expiration Date': (
                        <Typography color="primary.error">
                          {vehicle.insurance?.validTill}
                        </Typography>
                      ),
                    },
                  }}
                />
              </Stack>
            ),
          },
          { label: 'History', component: <></> },
        ]}
      />
    </Stack>
  );
};

export default VehicleDetail;
