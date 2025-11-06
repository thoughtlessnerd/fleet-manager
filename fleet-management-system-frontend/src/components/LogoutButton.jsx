import { Button } from '@mui/material';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext.jsx';

export default function LogoutButton() {
  const { signOut } = useAuth();
  const onLogout = async () => {
    try {
      await axios.get('/auth/logout');
      signOut();
    } catch (error) {
      console.log(error);
    } finally {
      window.location.href = '/';
    }
  };

  return <Button onClick={onLogout}>Logout</Button>;
}
