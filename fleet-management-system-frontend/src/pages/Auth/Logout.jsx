import { useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function Logout() {
  const { signOut } = useAuth();

  useEffect(() => {
    (async () => {
      try {
        await axios.get('/auth/logout', { baseURL: import.meta.env.VITE_IDENTITY_API });
        signOut();
      } catch (error) {
        console.log(error);
      } finally {
        window.location.href = '/';
      }
    })();
  });

  return null;
}
