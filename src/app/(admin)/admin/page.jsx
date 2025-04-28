'use client';

import { useEffect, useState } from 'react';
import { getServerStats, getAnalytics } from '@/lib/api-clients/admin';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import {
  FaMemory,
  FaCpu,
  FaServer,
  FaNetworkWired,
  FaGlobe,
  FaTrash,
} from 'react-icons/fa';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [
          analyticsResponse,
          metricsResponse
        ] = await Promise.all([
          getAnalytics(),
          getServerStats()
        ]);

        setAnalytics(analyticsResponse.data);
        setMetrics(parsePrometheusMetrics(metricsResponse));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
    fetchData();
    }
    // Refresh metrics every 15 seconds
    const interval = setInterval(() => {
      getServerStats().then((resp) => {
        setMetrics(parsePrometheusMetrics(resp));
      });
    }, 15000);

    return () => clearInterval(interval);
    
  }, [user]);

  const parsePrometheusMetrics = (rawMetrics) => {
    if (!rawMetrics || typeof rawMetrics !== 'string') return {};
    const parsed = {};
    const lines = rawMetrics.split('\n');

    lines.forEach((line) => {
      if (line && !line.startsWith('#')) {
        const [key, value] = line.split(' ');
        if (key && value) {
          parsed[key] = parseFloat(value);
        }
      }
    });

    return parsed;
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  };

  const formatSeconds = (seconds) => {
    return `${seconds.toFixed(2)}s`;
  };

  const parseHttpMetrics = (metrics) => {
    const httpMetrics = {};
    Object.keys(metrics).forEach((key) => {
      if (key.startsWith('http_requests_total{')) {
        const matches = key.match(
          /route="([^"]+)",method="([^"]+)",status="([^"]+)"/
        );
        if (matches) {
          const [_, route, method, status] = matches;
          if (!httpMetrics[route]) {
            httpMetrics[route] = { total: 0, methods: {} };
          }
          httpMetrics[route].total += metrics[key];
          if (!httpMetrics[route].methods[method]) {
            httpMetrics[route].methods[method] = 0;
          }
          httpMetrics[route].methods[method] += metrics[key];
        }
      }
    });
    return httpMetrics;
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
      </div>
    );
  }

  return (
    <div className='space-y-8 py-6 sm:px-6 sm:py-8'>
      <h1 className='text-xl sm:text-2xl font-bold text-gray-800'>
        Analytics Dashboard
      </h1>

      {/* Business Analytics */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6 border-l-4 border-blue-500'>
            <h3 className='text-gray-500 text-sm sm:text-base font-medium'>
              Total Users
            </h3>
            <p className='text-2xl sm:text-3xl font-semibold text-gray-800 mt-1 sm:mt-2'>
              {analytics?.users?.total}
            </p>
          </div>
        </Card>
        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6 border-l-4 border-blue-400'>
            <h3 className='text-gray-500 text-sm sm:text-base font-medium'>
              Total Subscriptions
            </h3>
            <p className='text-2xl sm:text-3xl font-semibold text-gray-800 mt-1 sm:mt-2'>
              {analytics?.subscriptions?.total}
            </p>
          </div>
        </Card>
        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6 border-l-4 border-blue-400'>
            <h3 className='text-gray-500 text-sm sm:text-base font-medium'>
              Active Subscriptions
            </h3>
            <p className='text-2xl sm:text-3xl font-semibold text-gray-800 mt-1 sm:mt-2'>
              {analytics?.subscriptions?.active}
            </p>
          </div>
        </Card>
        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6 border-l-4 border-blue-300'>
            <h3 className='text-gray-500 text-sm sm:text-base font-medium'>
              Total Revenue
            </h3>
            <p className='text-2xl sm:text-3xl font-semibold text-gray-800 mt-1 sm:mt-2'>
              ${analytics?.revenue?.total}
            </p>
          </div>
        </Card>
        {/* <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6 border-l-4 border-blue-200'>
            <h3 className='text-gray-500 text-sm sm:text-base font-medium'>
              Total Tasks
            </h3>
            <p className='text-2xl sm:text-3xl font-semibold text-gray-800 mt-1 sm:mt-2'>
              {(analytics?.taskCount?.search || 0) +
                (analytics?.taskCount?.resume || 0)}
            </p>
          </div>
        </Card> */}
      </div>

      {/* System Metrics */}
      <h2 className='text-lg sm:text-xl font-semibold text-gray-800 mt-2'>
        System Metrics
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {/* CPU Metrics */}
        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>CPU Usage</h3>
              {/* <FaCpu className='text-blue-600 text-xl' /> */}
            </div>
            <div className='space-y-2'>
              <div>
                <p className='text-sm text-gray-500'>System CPU Time</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(
                    metrics?.process_cpu_system_seconds_total || 0
                  )}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>User CPU Time</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(metrics?.process_cpu_user_seconds_total || 0)}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Memory Metrics */}
        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>
                Memory Usage
              </h3>
              <FaMemory className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2'>
              <div>
                <p className='text-sm text-gray-500'>Heap Used</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatBytes(metrics?.nodejs_heap_size_used_bytes || 0)}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Resident Memory</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatBytes(metrics?.process_resident_memory_bytes || 0)}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Event Loop Metrics */}
        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>Event Loop</h3>
              <FaServer className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2'>
              <div>
                <p className='text-sm text-gray-500'>Lag (p90)</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(
                    metrics?.nodejs_eventloop_lag_p90_seconds || 0
                  )}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Active Resources</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {metrics?.nodejs_active_resources_total || 0}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Network Metrics */}
        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>Network</h3>
              <FaNetworkWired className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2'>
              <div>
                <p className='text-sm text-gray-500'>Active Handles</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {metrics?.nodejs_active_handles_total || 0}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Active Requests</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {metrics?.nodejs_active_requests_total || 0}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* HTTP Request Metrics */}
      <h2 className='text-lg sm:text-xl font-semibold text-gray-800 mt-4'>
        HTTP Request Metrics
      </h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>
                Request Statistics
              </h3>
              <FaGlobe className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 pr-2'>
              {metrics && Object.entries(parseHttpMetrics(metrics)).slice(0, 5).map(
                ([route, data]) => (
                  <div key={route} className='border-b pb-2'>
                    <p className='text-sm font-medium text-gray-600'>{route}</p>
                    <div className='flex justify-between items-center'>
                      <span className='text-sm text-gray-500'>Total Requests:</span>
                      <span className='font-semibold text-blue-600'>{data.total}</span>
                    </div>
                    {Object.entries(data.methods).map(([method, status]) => (
                      <div
                        key={method}
                        className='flex justify-between items-center'
                      >
                        <span className='text-xs text-gray-500'>Method:</span>
                        <span className='text-sm text-blue-600'>{method}</span>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>
        </Card>

        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>
                Garbage Collection
              </h3>
              <FaTrash className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2'>
              <div>
                <p className='text-sm text-gray-500'>Major GC Duration</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(
                    metrics?.['nodejs_gc_duration_seconds_sum{kind="major"}'] ||
                      0
                  )}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Minor GC Duration</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(
                    metrics?.['nodejs_gc_duration_seconds_sum{kind="minor"}'] ||
                      0
                  )}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Incremental GC Duration</p>
                <p className='text-lg font-semibold text-gray-600'>
                  {formatSeconds(
                    metrics?.['nodejs_gc_duration_seconds_sum{kind="incremental"}'] ||
                      0
                  )}
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className='p-4 sm:p-6'>
            <div className='flex items-center justify-between mb-3'>
              <h3 className='text-base sm:text-lg font-semibold text-gray-800'>
                Request Durations
              </h3>
              <FaServer className='text-blue-600 text-xl' />
            </div>
            <div className='space-y-2 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 pr-2'>
              {metrics && Object.entries(metrics)
                .filter(([key]) =>
                  key.startsWith('http_request_duration_seconds_sum')
                )
                .slice(0, 5)
                .map(([key, value]) => {
                  // Updated regex to also capture status
                  const matches = key.match(/route="([^"]+)",method="([^"]+)",status="([^"]+)"/);
                  if (matches) {
                    const [_, route, method, status] = matches;
                    return (
                      <div key={`${route}-${method}-${status}`} className='border-b pb-2'>
                        <p className='text-sm font-medium text-gray-600'>
                          Route: <span className='font-semibold text-blue-500'>{route}</span>
                        </p>
                        <div className='flex justify-between items-center'>
                          <span className='text-sm text-gray-500'>Method:</span>
                          <span className='font-semibold text-xs text-blue-500'>{method}</span>
                        </div>
                        <div className='flex justify-between items-center'>
                          <span className='text-sm text-gray-500'>Duration:</span>
                          <span className='font-semibold text-sm text-blue-500'>{formatSeconds(value)}</span>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
            </div>
          </div>
        </Card>
      </div>

      {/* User Activity */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4'>
        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6'>
            <h3 className='text-base sm:text-lg font-semibold text-gray-800 text-gray-800 border-b border-gray-200 pb-2 mb-4'>
              Recent Users
            </h3>
            <div className='space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 pr-2'>
              {analytics?.users?.recent.slice(0, 5).map((user) => (
                <div
                  key={user._id}
                  className='flex items-center justify-between p-3 hover:bg-blue-50 rounded-lg transition-colors duration-200 border-b border-gray-200'
                >
                  <div className='truncate'>
                    <p className='font-medium text-gray-800'>{`${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || user.email}</p>
                    <p className='text-sm text-gray-500'>{user.email || user.username}</p>
                  </div>
                  <span className='text-xs sm:text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full'>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className='hover:shadow-lg transition-shadow duration-200'>
          <div className='p-4 sm:p-6'>
            <h3 className='text-base sm:text-lg font-semibold text-gray-800 text-gray-800 border-b border-gray-200 pb-2 mb-4'>
              Recent Subscriptions
            </h3>
            <div className='space-y-4 max-h-80 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-blue-50 pr-2'>
              {analytics?.subscriptions?.recent.slice(0, 5).map((sub) => (
                <div
                  key={sub._id}
                  className='flex flex-col gap-1 p-3 hover:bg-blue-50 rounded-lg transition-colors duration-200 border-b border-gray-200'
                >
                  <div className='flex items-center justify-between'>
                    <div className='truncate'>
                      <p className='font-medium text-gray-800'>{sub.user?.name || sub.user?.username || sub.user?.email}</p>
                      <p className='text-sm text-gray-500'>{sub.user?.email || sub.user?.username}</p>
                    </div>
                    <span className='text-xs sm:text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full'>
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 mt-1 text-xs text-gray-700'>
                    <div><span className='font-semibold'>Plan:</span> {sub.plan?.name || '-'} ({sub.plan?.amount} {sub.plan?.currency?.toUpperCase()})</div>
                    <div><span className='font-semibold'>Status:</span> {sub.status}</div>
                    <div><span className='font-semibold'>Current Period:</span> {sub.currentPeriod ? `${new Date(sub.currentPeriod.start).toLocaleDateString()} - ${new Date(sub.currentPeriod.end).toLocaleDateString()}` : '-'}</div>
                    <div><span className='font-semibold'>Cancel at Period End:</span> {sub.cancelAtPeriodEnd ? 'Yes' : 'No'}</div>
                    {sub.canceledAt && (
                      <div><span className='font-semibold'>Canceled At:</span> {new Date(sub.canceledAt).toLocaleDateString()}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
