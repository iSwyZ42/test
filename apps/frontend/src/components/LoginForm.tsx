'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import api, { endpoints } from '@/lib/api';

export function LoginForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });
  const [token, setToken] = useState<string | null>(null);

  const loginMutation = useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const response = await api.post(endpoints.login, credentials);
      return response.data;
    },
    onSuccess: (data) => {
      if (data.success && data.data.access_token) {
        localStorage.setItem('auth_token', data.data.access_token);
        setToken(data.data.access_token);
      }
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (userData: { email: string; password: string; name: string }) => {
      const response = await api.post(endpoints.register, userData);
      return response.data;
    },
    onSuccess: (data) => {
      if (data.success && data.data.access_token) {
        localStorage.setItem('auth_token', data.data.access_token);
        setToken(data.data.access_token);
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      loginMutation.mutate({
        email: formData.email,
        password: formData.password,
      });
    } else {
      registerMutation.mutate(formData);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    setToken(null);
    setFormData({ email: '', password: '', name: '' });
  };

  if (token) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className="text-green-600 mb-4">
            <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Successfully Authenticated!</h3>
          <p className="text-gray-600 mb-4">
            You are now logged in. The authentication token has been stored locally.
          </p>
          <div className="bg-gray-100 p-4 rounded-md mb-4">
            <code className="text-sm text-gray-800 break-all">
              {token.substring(0, 50)}...
            </code>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary"
          >
            Logout
          </button>
        </div>

        <div className="card">
          <h4 className="text-lg font-medium text-gray-900 mb-4">Demo Credentials</h4>
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <p className="text-sm text-blue-800">
              <strong>Email:</strong> user@example.com<br />
              <strong>Password:</strong> password123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {isLogin ? 'Sign In' : 'Create Account'}
        </h2>
        <p className="mt-2 text-gray-600">
          {isLogin 
            ? 'Welcome back! Please sign in to your account.'
            : 'Create a new account to get started.'
          }
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div>
            <label htmlFor="name" className="form-label">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required={!isLogin}
              className="form-input"
              placeholder="Enter your full name"
            />
          </div>
        )}

        <div>
          <label htmlFor="email" className="form-label">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="form-input"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
            className="form-input"
            placeholder="Enter your password"
          />
        </div>

        {(loginMutation.error || registerMutation.error) && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="text-sm text-red-800">
              {(loginMutation.error || registerMutation.error)?.message || 'Authentication failed'}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loginMutation.isLoading || registerMutation.isLoading}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {(loginMutation.isLoading || registerMutation.isLoading) ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              {isLogin ? 'Signing in...' : 'Creating account...'}
            </div>
          ) : (
            isLogin ? 'Sign In' : 'Create Account'
          )}
        </button>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="text-blue-600 hover:text-blue-500 text-sm"
        >
          {isLogin 
            ? "Don't have an account? Sign up"
            : "Already have an account? Sign in"
          }
        </button>
      </div>

      <div className="card">
        <h4 className="text-lg font-medium text-gray-900 mb-4">Demo Credentials</h4>
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <p className="text-sm text-blue-800">
            <strong>Email:</strong> user@example.com<br />
            <strong>Password:</strong> password123
          </p>
        </div>
      </div>
    </div>
  );
}
