'use client';

import { useEffect, useState } from 'react';
import { getSupportRequests, updateSupportRequest } from '@/lib/api-clients/admin';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function SupportPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [activeRequest, setActiveRequest] = useState(null);

  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchRequests();
    }
  }, [user, page, search, selectedStatus]);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 10,
        search,
        ...(selectedStatus !== 'all' && { status: selectedStatus })
      };
      const response = await getSupportRequests(params);
      setRequests(response.data.requests);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching support requests:', error);
      toast.error('Failed to fetch support requests');
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (requestId) => {
    try {
      await updateSupportRequest(requestId, { resolved: true });
      toast.success('Support request resolved');
      setActiveRequest(null);
      fetchRequests();
    } catch (error) {
      toast.error('Failed to resolve support request');
    }
  };

  const getStatusBadgeClass = (resolved) => {
    return resolved
      ? 'bg-green-100 text-green-800 border border-green-200'
      : 'bg-yellow-100 text-yellow-800 border border-yellow-200';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="text-sm text-gray-500">Total Requests</div>
          <div className="text-2xl font-bold text-gray-900 mt-2">{requests.length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500">Open Requests</div>
          <div className="text-2xl font-bold text-yellow-600 mt-2">
            {requests.filter(r => !r.resolved).length}
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500">Resolved</div>
          <div className="text-2xl font-bold text-green-600 mt-2">
            {requests.filter(r => r.resolved).length}
          </div>
        </Card>
      </div>

      {/* Search and Filter Section */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search requests..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FaFilter className="text-gray-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="all">All Requests</option>
              <option value="open">Open</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Support Requests Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact Info
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Message
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {requests.map((request) => (
                <tr key={request._id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-700 font-medium text-sm">
                          {request.name?.[0] || '?'}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {request.name || 'No Name'}
                        </div>
                        <div className="text-sm text-gray-500">
                          {request.email}
                        </div>
                        {request.phone && (
                          <div className="text-sm text-gray-500">
                            {request.phone}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{request.subject || 'No Subject'}</div>
                    <div className="text-sm text-gray-500 line-clamp-2">{request.message}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${getStatusBadgeClass(request.resolved)}`}>
                      {request.resolved ? 'Resolved' : 'Open'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(request.createdAt).toLocaleTimeString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => setActiveRequest(request)}
                      className={`inline-flex items-center px-3 py-1.5 border rounded-md text-sm font-medium transition-colors duration-150
                        ${request.resolved
                          ? 'border-gray-300 text-gray-700 hover:bg-gray-50'
                          : 'border-purple-600 text-purple-600 hover:bg-purple-50'
                        }`}
                    >
                      {request.resolved ? 'View' : 'Resolve'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Page <span className="font-medium">{page}</span> of{' '}
              <span className="font-medium">{totalPages}</span>
            </p>
            <div className="space-x-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-150
                    ${page === i + 1
                      ? 'bg-purple-600 text-white'
                      : 'text-gray-700 hover:bg-purple-50'
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Modal */}
      {activeRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Support Request Details</h3>
              <button
                onClick={() => setActiveRequest(null)}
                className="text-gray-400 hover:text-gray-500 text-xl"
              >
                ×
              </button>
            </div>
            <div className="mb-4 space-y-2">
              <p className="text-sm text-gray-600">From: {activeRequest.email}</p>
              {activeRequest.phone && (
                <p className="text-sm text-gray-600">Phone: {activeRequest.phone}</p>
              )}
              {activeRequest.subject && (
                <p className="text-sm text-gray-600">Subject: {activeRequest.subject}</p>
              )}
              <div className="mt-2 p-3 bg-gray-50 rounded">
                <p className="text-sm whitespace-pre-wrap">{activeRequest.message}</p>
              </div>
            </div>
            {!activeRequest.resolved && (
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setActiveRequest(null)}
                  className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleResolve(activeRequest._id)}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Mark as Resolved
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
} 