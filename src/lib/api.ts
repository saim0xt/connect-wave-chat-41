import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data: { email: string; password: string; full_name?: string }) =>
    api.post('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  
  getMe: () => api.get('/auth/me'),
  
  updateProfile: (data: any) => api.patch('/auth/profile', data),
  
  verifyEmail: (token: string) => api.post('/auth/verify-email', { token }),
};

// Tracked Items API
export const itemsAPI = {
  getAll: (params?: { limit?: number; offset?: number; category_id?: string; search?: string }) =>
    api.get('/items', { params }),
  
  getById: (id: string) => api.get(`/items/${id}`),
  
  create: (data: { url: string; alert_threshold?: number; tracking_frequency?: string }) =>
    api.post('/items', data),
  
  update: (id: string, data: any) => api.patch(`/items/${id}`, data),
  
  delete: (id: string) => api.delete(`/items/${id}`),
  
  refresh: (id: string) => api.post(`/items/${id}/refresh`),
  
  getHistory: (id: string, days?: number) =>
    api.get(`/items/${id}/history`, { params: { days } }),
  
  getPrediction: (id: string, days?: number) =>
    api.get(`/items/${id}/prediction`, { params: { days } }),
};

// Categories API
export const categoriesAPI = {
  getAll: () => api.get('/categories'),
};

// Subscriptions API
export const subscriptionsAPI = {
  getAll: () => api.get('/subscriptions'),
  create: (data: any) => api.post('/subscriptions', data),
  update: (id: string, data: any) => api.patch(`/subscriptions/${id}`, data),
  delete: (id: string) => api.delete(`/subscriptions/${id}`),
};

// Alerts API
export const alertsAPI = {
  getAll: (params?: { unread?: boolean }) => api.get('/alerts', { params }),
  markAsRead: (id: string) => api.patch(`/alerts/${id}/read`),
  markAllAsRead: () => api.post('/alerts/read-all'),
};

export default api;
