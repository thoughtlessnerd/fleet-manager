import React from 'react';
import GoogleButton from 'react-google-button';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import LoginCarousel from './LoginCarousel/LoginCarousel';

const IDENTITY_API = import.meta.env.VITE_IDENTITY_API;
const redirectToGoogleSSO = async () => {
  window.location.href = `${IDENTITY_API}/auth/google`;
};

function Login() {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  return (
    <Stack
      direction="row"
      sx={{
        display: 'flex',
        placeItems: 'center',
        height: '100vh',
        width: '100vw',
      }}
    >
      <Stack
        direction="column"
        sx={{
          width: '0',
          height: '100%',
          position: 'relative',
          flex: '1 1 0px',
        }}
      >
        <Stack
          direction="row"
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Box
            component="img"
            src="./images/logo-black-purple.png"
            alt="logo"
            sx={{
              height: { xs: '4rem', sm: '8rem' },
              objectFit: 'contain',
            }}
          />
          <FormControl sx={{ minWidth: { xs: '6rem', sm: '10rem' } }}>
            <Select
              defaultValue="en"
              sx={{
                backgroundColor: 'white',
                border: 'none',
                color: 'black',
                padding: '0.5rem',
                marginRight: { xs: '1rem', sm: '3rem' },
                fontSize: '1rem',
              }}
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="es">Español</MenuItem>
            </Select>
          </FormControl>
        </Stack>
        <Stack
          direction="column"
          sx={{
            padding: { xs: '1rem', sm: '6rem' },
          }}
        >
          <Stack
            direction="column"
            component="form"
            sx={{
              width: '100%',
              gap: '1rem',
            }}
          >
            <Stack direction="column">
              <Typography variant="h6" color="gray" fontWeight="500" gutterBottom>
                Welcome to ROQIT
              </Typography>
              <Typography variant="h4" color="black" fontWeight="700" gutterBottom>
                ROQIT - Fleet Management
              </Typography>
            </Stack>
            <FormControl sx={{ width: '100%' }}>
              <InputLabel htmlFor="outlined-adornment-email">Email</InputLabel>
              <OutlinedInput id="outlined-adornment-email" type="text" label="Email" />
            </FormControl>
            <FormControl>
              <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
              <OutlinedInput
                id="outlined-adornment-password"
                type={showPassword ? 'text' : 'password'}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      onMouseUp={handleMouseUpPassword}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Password"
              />
            </FormControl>
            <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between' }}>
              <FormControlLabel control={<Checkbox />} label="Stay Logged In" />
              <Button
                variant="text"
                sx={{
                  '&:hover': {
                    background: 'transparent',
                  },
                }}
              >
                Forgot Password?
              </Button>
            </Stack>
            <Button
              variant="contained"
              color="primary"
              sx={{
                width: '100%',
                py: '0.8rem',
              }}
            >
              Login
            </Button>
            <Divider>OR</Divider>
            <Button
              onClick={redirectToGoogleSSO}
              sx={{
                width: '100%',
              }}
            >
              <GoogleButton style={{ width: '100%' }} />
            </Button>
          </Stack>
        </Stack>
      </Stack>
      {window.innerHeight / window.innerWidth < 1 ? <LoginCarousel /> : null}
    </Stack>
  );
}

export default Login;
