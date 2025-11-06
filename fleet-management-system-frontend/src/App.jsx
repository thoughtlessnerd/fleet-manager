import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Routes from '@/routes/Routes.jsx';
import { StoreProvider } from '@/contexts/StoresContext.jsx';

function App() {
  return (
    <Router>
      <AuthProvider>
        <StoreProvider>
          <Routes />
        </StoreProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
