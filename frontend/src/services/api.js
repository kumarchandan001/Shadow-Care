import axios from 'axios';

/**
 * Axios instance pre-configured for the Shadow Care API.
 * Uses the Vite proxy in development (requests to /api → localhost:5000).
 */
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach token from localStorage if present
const token = localStorage.getItem('sc_token');
if (token) {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Response interceptor — handle 401 (expired token)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token expired — clear auth and redirect to login
      localStorage.removeItem('sc_token');
      localStorage.removeItem('sc_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
