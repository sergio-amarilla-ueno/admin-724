import axios from 'axios';

const api = axios.create({
  baseURL: 'https://core-services-tigo-services-dev-sae-1-yuwex.emp-dev-sae1.ueno.com.py/tigo/admin724/',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;