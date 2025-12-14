'use client';

import { useQuery } from '@tanstack/react-query';
import api, { endpoints } from '@/lib/api';

export function ApiHealthCheck() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const response = await api.get(endpoints.health);
      return response.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Checking API health...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 mb-4">
          <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">API Connection Failed</h3>
        <p className="text-gray-600 mb-4">Unable to connect to the API server.</p>
        <button
          onClick={() => refetch()}
          className="btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  if (data) {
    const statusColor = data.status === 'ok' ? 'text-green-600' : 'text-red-600';
    const statusIcon = data.status === 'ok' ? (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ) : (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    );

    return (
      <div className="space-y-6">
        <div className="text-center">
          <div className={`inline-flex items-center ${statusColor} mb-4`}>
            {statusIcon}
            <span className="ml-2 text-2xl font-bold capitalize">{data.status}</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">API Health Status</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card text-center">
            <div className="text-sm text-gray-600">Status</div>
            <div className={`text-lg font-semibold capitalize ${statusColor}`}>
              {data.status}
            </div>
          </div>
          
          <div className="card text-center">
            <div className="text-sm text-gray-600">Database</div>
            <div className={`text-lg font-semibold capitalize ${
              data.database === 'connected' ? 'text-green-600' : 'text-red-600'
            }`}>
              {data.database}
            </div>
          </div>
          
          <div className="card text-center">
            <div className="text-sm text-gray-600">Redis</div>
            <div className={`text-lg font-semibold capitalize ${
              data.redis === 'connected' ? 'text-green-600' : 'text-red-600'
            }`}>
              {data.redis}
            </div>
          </div>
          
          <div className="card text-center">
            <div className="text-sm text-gray-600">Uptime</div>
            <div className="text-lg font-semibold text-gray-900">
              {Math.floor(data.uptime / 1000)}s
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Information</h3>
          <dl className="grid grid-cols-1 gap-4">
            <div>
              <dt className="text-sm font-medium text-gray-600">Version</dt>
              <dd className="text-sm text-gray-900">{data.version}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Environment</dt>
              <dd className="text-sm text-gray-900 capitalize">{data.environment}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Timestamp</dt>
              <dd className="text-sm text-gray-900">{new Date(data.timestamp).toLocaleString()}</dd>
            </div>
          </dl>
        </div>

        <div className="text-center">
          <button
            onClick={() => refetch()}
            className="btn-secondary"
          >
            Refresh Status
          </button>
        </div>
      </div>
    );
  }

  return null;
}
