import axios from 'axios';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';
import { useEffect } from 'react';

export default function useRequestProgressBar() {
  useEffect(() => {
    axios.interceptors.request.use((config) => {
      NProgress.start();

      return config;
    });

    axios.interceptors.response.use(
      (response) => {
        NProgress.done();

        return response;
      },
      (error) => {
        NProgress.done();

        return Promise.reject(error);
      }
    );
  }, []);
}
