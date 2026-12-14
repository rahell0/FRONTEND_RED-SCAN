
import axios from 'axios';

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    'https://backendred-scan-production.up.railway.app/api',
});

// Mengirim token JWT secara otomatis
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('redscan_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;