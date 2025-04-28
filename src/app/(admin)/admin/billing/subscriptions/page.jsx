'use client';

import { useEffect, useState } from 'react';
import { getUserSubscriptions } from '@/lib/api-clients/billing';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  console.log(subscriptions);

  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchSubscriptions();
    }
  }, [user, page, search, filter]);
  
  const fetchSubscriptions = async () => {
    try {
      setLoading(true);
      const response = await getUserSubscriptions();
      setSubscriptions(response.data.subscriptions);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      toast.error('Failed to fetch subscriptions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (value) => {
    if (!value) return '-';
    let date;
    if (typeof value === 'number') {
      // If 10 digits, treat as seconds
      date = value.toString().length === 10 ? new Date(value * 1000) : new Date(value);
    } else {
      date = new Date(value);
    }
    if (isNaN(date.getTime())) return '-';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount, currency = 'EUR') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(amount / 100);
  };

  const getStatusBadgeClass = (status) => {
    const classes = {
      active: 'bg-green-100 text-green-800 border border-green-200',
      canceled: 'bg-red-100 text-red-800 border border-red-200',
      incomplete: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      past_due: 'bg-orange-100 text-orange-800 border border-orange-200',
      unpaid: 'bg-red-100 text-red-800 border border-red-200',
      default: 'bg-gray-100 text-gray-800 border border-gray-200'
    };
    return classes[status.toLowerCase()] || classes.default;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const totalRevenue = subscriptions.reduce((sum, sub) =>
    sum + (sub.plan?.amount || 0), 0
  );

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="text-sm text-gray-500">Total Subscriptions</div>
          <div className="text-2xl font-bold text-gray-900 mt-2">{subscriptions.length}</div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500">Monthly Revenue</div>
          <div className="text-2xl font-bold text-blue-600 mt-2">
            {formatCurrency(totalRevenue)}
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500">Active Subscriptions</div>
          <div className="text-2xl font-bold text-green-600 mt-2">
            {subscriptions.filter(s => s.status === 'active').length}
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
              placeholder="Search subscriptions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-600"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FaFilter className="text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-600"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="canceled">Canceled</option>
              <option value="past_due">Past Due</option>
              <option value="unpaid">Unpaid</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Subscriptions Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Plan
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Period
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subscriptions.map((subscription) => (
                <tr key={subscription._id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-700 font-medium text-sm">
                          {subscription.user?.username?.[0].toUpperCase()}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {subscription.user?.username || ' '}
                        </div>
                        <div className="text-sm text-gray-500">
                          {subscription.user?.email || ' '}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono bg-gray-100 px-2 py-1 rounded text-gray-600">
                      {subscription.plan?.name || subscription.subscriptionId}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${getStatusBadgeClass(subscription.status)}`}>
                      {subscription.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(
                        subscription.plan?.amount,
                        subscription.plan?.currency
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(subscription.currentPeriod?.start)}
                    </div>
                    <div className="text-xs text-gray-500">
                      to {formatDate(subscription.currentPeriod?.end)}
                    </div>
                    <div className="mt-1 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-300"
                        style={{
                          width: `${((Date.now() / 1000 - subscription.currentPeriod?.start) /
                            (subscription.currentPeriod?.end - subscription.currentPeriod?.start)) * 100}%`
                        }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {/* <div className={`w-2 h-2 rounded-full ${subscription.subscriptionData?.default_payment_method ? 'bg-green-400' : 'bg-gray-400'
                        }`}></div> */}
                      {/* <span className="text-sm text-gray-500">
                        {subscription.subscriptionData?.default_payment_method || 'N/A'}
                      </span> */}
                    </div>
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
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-blue-50'
                    }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
} 