import React, { Suspense } from 'react';
import { Routes as BrowserRoutes, Route } from 'react-router-dom';
import LoginPage from '@/pages/Auth/Login.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Loader from '@/components/Loader.jsx';
import Home from '@/pages/Home/Home.jsx';

function Routes() {
  const auth = useAuth();

  if (auth.loading) {
    return <Loader />;
  }

  return (
    <Suspense fallback={<Loader />}>
      <BrowserRoutes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<ProtectedRoute element={<Home />} />} />
      </BrowserRoutes>
    </Suspense>
  );
}

export default Routes;
