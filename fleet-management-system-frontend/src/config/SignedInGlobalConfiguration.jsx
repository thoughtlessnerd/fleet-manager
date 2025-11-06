import React from 'react';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { ToastContainer, toast, Bounce } from 'react-toastify';

axios.defaults.baseURL = import.meta.env.VITE_API;
const alert = withReactContent(Swal);

window.sdk = {
  alert,
  toast,
};

export default function SignedInGlobalConfiguration() {
  return (
    <>
      <div />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        stacked
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </>
  );
}
