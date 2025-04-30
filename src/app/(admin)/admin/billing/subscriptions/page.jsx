'use client';

import { useEffect, useState } from 'react';
import { getAdminSubscriptions } from '@/lib/api-clients/admin';
import { Card } from '@/components/ui/Card2';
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
  // console.log(subscriptions);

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
      const response = await getAdminSubscriptions();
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
      active: 'bg-[#00B388] text-white border border-[#00B388]',
      canceled: 'bg-[#FFC080] text-white border border-[#FFC080]',
      incomplete: 'bg-[#F7DC6F] text-white border border-[#F7DC6F]',
      past_due: 'bg-[#FF69B4] text-white border border-[#FF69B4]',
      unpaid: 'bg-[#FFC080] text-white border border-[#FFC080]',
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
        <Card className="p-6 bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200">
          <div className="text-sm text-[#0072CE] font-semibold mb-1">Total Subscriptions</div>
          <div className="text-2xl font-bold text-gray-900 mt-2">{subscriptions.length}</div>
        </Card>
        <Card className="p-6 bg-white border border-[#0072CE] shadow-sm hover:shadow-lg transition-shadow duration-200">
          <div className="text-sm text-[#00B388] font-semibold mb-1">Monthly Revenue</div>
          <div className="text-2xl font-bold text-[#0072CE] mt-2">
            {formatCurrency(totalRevenue)}
          </div>
        </Card>
        <Card className="p-6 bg-white border border-[#0057D9] shadow-sm hover:shadow-lg transition-shadow duration-200">
          <div className="text-sm text-[#0057D9] font-semibold mb-1">Active Subscriptions</div>
          <div className="text-2xl font-bold text-[#00B388] mt-2">
            {subscriptions.filter(s => s.status === 'active').length}
          </div>
        </Card>
      </div>

      {/* Search and Filter Section */}
      <Card className="p-4 bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search subscriptions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00B388] focus:border-[#00B388] text-gray-600 transition-colors duration-150"
            />
          </div>
          <div className="flex items-center space-x-2">
            <FaFilter className="text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00B388] focus:border-[#00B388] text-gray-600 transition-colors duration-150"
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
      <Card className="overflow-hidden bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-[#F7FAFC]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider">Plan</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider">Period</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {subscriptions.map((subscription) => (
                <tr key={subscription._id} className="hover:bg-[#F1F8F6] transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-[#E6F7F1] rounded-full flex items-center justify-center">
                        <span className="text-[#0072CE] font-bold text-sm">
                          {subscription.user?.username?.[0]?.toUpperCase()}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-gray-900">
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
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border transition-colors duration-150
                      ${getStatusBadgeClass(subscription.status)}`}>
                      {subscription.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900">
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
                        className="h-full bg-[#0072CE] rounded-full transition-all duration-300"
                        style={{
                          width: `${((Date.now() / 1000 - subscription.currentPeriod?.start) /
                            (subscription.currentPeriod?.end - subscription.currentPeriod?.start)) * 100}%`
                        }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {/* Payment method status, if needed */}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-[#F7FAFC] border-t border-[#00B388]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Page <span className="font-bold">{page}</span> of{' '}
              <span className="font-bold">{totalPages}</span>
            </p>
            <div className="space-x-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 text-sm font-bold rounded-md transition-colors duration-150
                    ${page === i + 1
                      ? 'bg-[#0072CE] text-white'
                      : 'text-gray-700 hover:bg-[#E6F7F1]'}
                  `}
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