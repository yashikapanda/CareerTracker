import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Normalize API errors so components receive consistent, readable error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverMessage = error.response?.data?.message;
    const fieldErrors = error.response?.data?.errors || [];

    let message =
      serverMessage ||
      (error.code === 'ECONNABORTED'
        ? 'Request timed out. Please try again.'
        : 'Unable to reach the server. Please verify the backend is running.');

    if (error.response?.status === 503 && !serverMessage) {
      message = 'Database connection unavailable. Please check MongoDB.';
    }

    const normalizedError = new Error(message);
    normalizedError.status = error.response?.status || 0;
    normalizedError.fieldErrors = fieldErrors;
    return Promise.reject(normalizedError);
  }
);

export default api;
