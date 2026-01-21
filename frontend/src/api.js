import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance
const api = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/admin/login', { email, password }),
  register: (name, email, password) => api.post('/admin/register', { name, email, password }),
  getMe: () => api.get('/admin/me'),
  updateProfile: (data) => api.patch('/admin/me/update', data)
};

// Products API (Admin)
export const adminProductsAPI = {
  getAll: () => api.get('/admin/products'),
  create: (productData) => api.post('/admin/products', productData),
  update: (productId, productData) => api.put(`/admin/products/${productId}`, productData),
  delete: (productId) => api.delete(`/admin/products/${productId}`),
  toggleStatus: (productId) => api.patch(`/admin/products/${productId}/toggle`)
};

// Products API (Public)
export const productsAPI = {
  getAll: (featuredOnly = false) => api.get('/products', { params: { featured_only: featuredOnly } }),
  getById: (productId) => api.get(`/products/${productId}`)
};

export default api;