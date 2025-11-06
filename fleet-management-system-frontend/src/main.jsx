import ReactDOM from 'react-dom/client';
import React from 'react';
import './main.css';
import { createTheme } from '@mui/material';
import { ThemeProvider } from '@emotion/react';

import App from './App';

const theme = createTheme({
  palette: {
    primary: {
      background: '#fff',
      main: '#0047BA',
      light: '#F0F7FF',
      gray: '#F4F4F4',
      white: '#FFFFFF',
      textDark: '#666666',
      textLight: '#ffffff',
      textDarkBlue: '#5D6679',

      successLight: '#DEF7EC',
      success: '#03543F',

      errorLight: '#FFBCB4',
      error: '#DA1E28',

      warningLight: '#FFE486',
      warning: '#8D6F05',
    },
  },
  cssVariables: true,
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
