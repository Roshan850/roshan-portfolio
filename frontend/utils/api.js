import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor — unwrap data or throw clean error
api.interceptors.response.use(
  res => res.data,
  err => Promise.reject(new Error(err.response?.data?.error || err.message || 'Request failed'))
);

export const contactAPI = {
  submit: data => api.post('/contact', data),
};

export const projectsAPI = {
  getAll: category => api.get('/projects', { params: category ? { category } : {} }),
};

export const servicesAPI = {
  getAll: () => api.get('/services'),
};

export default api;