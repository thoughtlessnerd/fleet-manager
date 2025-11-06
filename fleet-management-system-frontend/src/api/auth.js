import axios from 'axios';

export const fetchAuthUser = async () => {
  try {
    const response = await axios.get('/user/profile', {
      withCredentials: true,
      baseURL: import.meta.env.VITE_IDENTITY_API,
    });

    if (response.data) {
      return response.data;
    }
  } catch (error) {
    throw new Error('User not authenticated');
  }
};
