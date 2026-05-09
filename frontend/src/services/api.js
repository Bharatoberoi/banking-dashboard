import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:3000/api`;

export const api = axios.create({
  baseURL: API_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('catalog_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function downloadCsv() {
  return api.get('/export', { responseType: 'blob' });
}
