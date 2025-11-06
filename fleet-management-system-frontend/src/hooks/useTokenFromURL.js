import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const baseUrl = import.meta.env.VITE_IDENTITY_API;

const getTokenFromUrl = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('token');
};

const storeToken = (token) => {
  localStorage.setItem('auth_token', token);
};

const getStoredToken = () => localStorage.getItem('auth_token');

export default function useTokenFromURL() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tokenFromUrl = getTokenFromUrl();

    if (tokenFromUrl) {
      storeToken(tokenFromUrl);
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 0);
    }

    const token = getStoredToken();

    if (token) {
      axios.defaults.headers.common.Authorization = `Bearer ${token}`;
      axios.defaults.baseURL = baseUrl;
    } else {
      axios.defaults.headers.common.Authorization = null;
    }

    setLoading(false);
  }, []);

  return loading;
}
