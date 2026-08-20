import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getApiErrorMessage = (error) => {
  const status = error?.response?.status;

  if (!error?.response) {
    return 'Unable to connect to the server. Please check your backend and try again.';
  }

  if (status === 400) {
    return error?.response?.data?.message || 'Please check your input and try again.';
  }

  if (status === 404) {
    return 'The requested note was not found.';
  }

  if (status === 500) {
    return 'Something went wrong on the server. Please try again later.';
  }

  return error?.response?.data?.message || 'An unexpected error occurred.';
};

export default api;
