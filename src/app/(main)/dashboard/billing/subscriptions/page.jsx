'use client';

import { useEffect, useState } from 'react';
import { getUserSubscriptions } from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const response = await getUserSubscriptions();
        setSubscriptions(response.data);
      } catch (error) {
        console.error('Error fetching subscriptions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold text-black">Subscriptions</h1>

      {/* Current Subscription */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-black">Current Subscription</h2>
        {subscriptions.length > 0 ? (
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-2xl font-bold text-black">{subscriptions[0].plan.name}</p>
                <p className="text-lg text-gray-700">
                  ${subscriptions[0].plan.amount}/{subscriptions[0].plan.interval}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-black">Status</p>
                <p className="text-sm text-gray-700">{subscriptions[0].status}</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-700">
                Started: {formatDate(subscriptions[0].currentPeriod.start)}
              </p>
              <p className="text-sm text-gray-700">
                Next billing: {formatDate(subscriptions[0].currentPeriod.end)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-gray-700">No active subscription</p>
        )}
      </div>

      {/* Available Plans */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100">
        <h2 className="text-xl font-semibold mb-4 text-black">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Basic Plan */}
          <div className="p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold mb-2 text-black">Basic</h3>
            <p className="text-3xl font-bold mb-4 text-black">$10<span className="text-lg text-gray-700">/mo</span></p>
            <ul className="space-y-2 mb-6">
              <li className="text-gray-700">✓ 5 campaigns</li>
              <li className="text-gray-700">✓ Basic analytics</li>
              <li className="text-gray-700">✓ Email support</li>
            </ul>
            <button className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700">
              Select Plan
            </button>
          </div>

          {/* Pro Plan */}
          <div className="p-6 rounded-lg border border-gray-200 bg-white">
            <h3 className="text-xl font-semibold mb-2 text-black">Pro</h3>
            <p className="text-3xl font-bold mb-4 text-black">$29<span className="text-lg text-gray-700">/mo</span></p>
            <ul className="space-y-2 mb-6">
              <li className="text-gray-700">✓ 20 campaigns</li>
              <li className="text-gray-700">✓ Advanced analytics</li>
              <li className="text-gray-700">✓ Priority support</li>
              <li className="text-gray-700">✓ API access</li>
            </ul>
            <button className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700">
              Select Plan
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold mb-2 text-black">Enterprise</h3>
            <p className="text-3xl font-bold mb-4 text-black">$99<span className="text-lg text-gray-700">/mo</span></p>
            <ul className="space-y-2 mb-6">
              <li className="text-gray-700">✓ Unlimited campaigns</li>
              <li className="text-gray-700">✓ Custom analytics</li>
              <li className="text-gray-700">✓ 24/7 support</li>
              <li className="text-gray-700">✓ Dedicated account manager</li>
            </ul>
            <button className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 