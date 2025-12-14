'use client';

import { useState } from 'react';
import { ApiHealthCheck } from '@/components/ApiHealthCheck';
import { UserList } from '@/components/UserList';
import { LoginForm } from '@/components/LoginForm';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('health');

  const tabs = [
    { id: 'health', label: 'Health Check' },
    { id: 'users', label: 'Users' },
    { id: 'auth', label: 'Authentication' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to the Monorepo App
        </h1>
        <p className="text-lg text-gray-600">
          A production-ready foundation with Turbo, Next.js 14, and NestJS 10
        </p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'health' && <ApiHealthCheck />}
          {activeTab === 'users' && <UserList />}
          {activeTab === 'auth' && <LoginForm />}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">🚀 Fast</h3>
          <p className="text-gray-600">
            Turbo-powered monorepo with optimized builds and caching for maximum performance.
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">🔧 Type Safe</h3>
          <p className="text-gray-600">
            Full TypeScript support with shared types across frontend and backend.
          </p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">🐳 Docker Ready</h3>
          <p className="text-gray-600">
            Complete Docker Compose setup with PostgreSQL, Redis, and Stripe CLI.
          </p>
        </div>
      </div>
    </div>
  );
}
