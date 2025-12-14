import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default api;

// API endpoints
export const endpoints = {
  // Health
  health: '/api/health',
  
  // Auth
  login: '/api/auth/login',
  register: '/api/auth/register',
  
  // Users
  users: '/api/users',
  user: (id: string) => `/api/users/${id}`,
  
  // Payments
  createPaymentIntent: '/api/payments/create-intent',
  confirmPayment: (id: string) => `/api/payments/confirm/${id}`,
  paymentStatus: (id: string) => `/api/payments/status/${id}`,
  webhook: '/api/payments/webhook',
};
