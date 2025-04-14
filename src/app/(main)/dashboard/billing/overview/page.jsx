'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getUserSubscriptions, getUserInvoices } from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';

export default function BillingOverviewPage() {
  const [subscription, setSubscription] = useState(null);
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subscriptionRes, invoicesRes] = await Promise.all([
          getUserSubscriptions(),
          getUserInvoices()
        ]);

        setSubscription(subscriptionRes.data[0]); // Most recent subscription
        setRecentInvoices(invoicesRes.data.slice(0, 5)); // Last 5 invoices
      } catch (error) {
        console.error('Error fetching billing overview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold text-black">Billing Overview</h1>

      {/* Current Plan */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-black">Current Plan</h2>
        {subscription ? (
          <div className="space-y-2">
            <p className="text-2xl font-bold text-black">{subscription.plan.name}</p>
            <p className="text-lg text-gray-700">
              ${subscription.plan.amount}/{subscription.plan.interval}
            </p>
            <p className="text-sm text-gray-700">
              Next billing date: {formatDate(subscription.currentPeriod.end)}
            </p>
          </div>
        ) : (
          <p className="text-gray-700">No active subscription</p>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-black">Recent Activity</h2>
        {recentInvoices.length > 0 ? (
          <div className="space-y-4">
            {recentInvoices.map((invoice) => (
              <div key={invoice._id} className="flex justify-between items-center border-b border-gray-200 pb-4">
                <div>
                  <p className="font-medium text-black">Invoice #{invoice.invoiceId}</p>
                  <p className="text-sm text-gray-700">{formatDate(invoice.createdAt)}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-black">${invoice.amountPaid / 100}</p>
                  <p className="text-sm text-gray-700">{invoice.status}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-700">No recent activity</p>
        )}
      </div>
    </div>
  );
} 