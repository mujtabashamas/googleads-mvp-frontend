'use client';

import { useEffect, useState } from 'react';
import {
  getUserSubscriptions,
  getPackages,
  createCheckoutSession,
  updateSubscription,
  cancelSubscription,
} from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [billingInterval, setBillingInterval] = useState('monthly');
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [upgradeLoading, setUpgradeLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        const response = await getUserSubscriptions();
        if (response.data) {
          setSubscriptions(response.data);
        }

        console.log(response.data);

        const resp2 = await getPackages();
        if (resp2.data) {
          setPackages(resp2.data);
        }
      } catch (error) {
        console.error('Error fetching subscriptions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  const handleCheckout = async (priceId) => {
    setCheckoutLoading(true);
    try {
      const response = await createCheckoutSession(priceId);
      if (response.data?.checkoutUrl) {
        window.location.href = response.data.checkoutUrl;
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
    } finally {
      setCheckoutLoading(false);
    }
  };

  const handleUpgrade = async (priceId) => {
    setUpgradeLoading(true);
    try {
      const response = await updateSubscription(priceId);
      if (response.data) {
        router.refresh();
      }
    } catch (error) {
      console.error('Error upgrading subscription:', error);
    } finally {
      setUpgradeLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription?')) {
      return;
    }

    setCancelLoading(true);
    try {
      await cancelSubscription();
      // Clear the subscriptions array to reset all button states
      setSubscriptions([]);
      // Fetch updated subscription data
      const updatedSubscriptions = await getUserSubscriptions();
      if (updatedSubscriptions.data) {
        setSubscriptions(updatedSubscriptions.data);
      }
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      alert(error.message || 'Failed to cancel subscription');
    } finally {
      setCancelLoading(false);
    }
  };

  const isCurrentPlan = (pkg) => {
    return subscriptions.some((sub) => sub.plan.id === pkg.price_id);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='space-y-6 p-6'>
      <h1 className='text-3xl font-bold text-black'>Subscriptions</h1>

      {/* Current Subscription */}
      {subscriptions[0]?.status === 'active' && (
        <div className='bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100'>
          <h2 className='text-xl font-semibold mb-4 text-black'>
            Current Subscription
          </h2>
          {subscriptions.length > 0 ? (
            <div className='space-y-4'>
              <div className='flex justify-between items-start'>
                <div>
                  <p className='text-2xl font-bold text-black'>
                    {subscriptions[0].plan.name}
                  </p>
                  <p className='text-lg text-gray-700'>
                    ${subscriptions[0].plan.amount}/
                    {billingInterval === 'monthly' ? 'month' : 'year'}
                  </p>
                </div>
                <div className='text-right'>
                  <p className='text-sm font-medium text-black'>Status</p>
                  <p className='text-sm text-gray-700'>
                    {subscriptions[0].status}
                  </p>
                </div>
              </div>
              <div className='space-y-2'>
                <p className='text-sm text-gray-700'>
                  Started: {formatDate(subscriptions[0].currentPeriod.start)}
                </p>
                <p className='text-sm text-gray-700'>
                  Next billing: {formatDate(subscriptions[0].currentPeriod.end)}
                </p>
              </div>
              <div className='pt-4'>
                <Button
                  onClick={handleCancelSubscription}
                  disabled={cancelLoading}
                  className='bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors duration-300 w-full sm:w-auto'
                >
                  {cancelLoading ? 'Cancelling...' : 'Cancel Subscription'}
                </Button>
              </div>
            </div>
          ) : (
            <p className='text-gray-700'>No active subscription</p>
          )}
        </div>
      )}

      {/* Billing Interval Toggle */}
      <div className='flex justify-center gap-2 mb-8'>
        <button
          onClick={() => setBillingInterval('monthly')}
          className={`px-6 py-2 rounded-full ${
            billingInterval === 'monthly'
              ? 'bg-blue-600 text-white '
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBillingInterval('yearly')}
          className={`px-6 py-2 rounded-full ${
            billingInterval === 'yearly'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600'
          }`}
        >
          Yearly
        </button>
      </div>

      {/* Available Plans */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
        {packages
          .filter((pkg) => pkg.tenure === billingInterval)
          .map((pkg, index) => {
            const isProPlan = pkg.name.toLowerCase() === 'pro';
            const isCurrent = isCurrentPlan(pkg);
            const isUpgrade = subscriptions.length > 0 && !isCurrent;

            return (
              <div
                key={pkg.price_id}
                className={`flex flex-col p-6 bg-white rounded-lg shadow-md border ${
                  isProPlan ? 'border-blue-200' : 'border-gray-200'
                }`}
              >
                <div className='mb-8'>
                  <h3 className='text-xl font-bold text-black mb-2'>
                    {pkg.name.charAt(0).toUpperCase() + pkg.name.slice(1)}
                  </h3>
                  <p className='text-black mb-4'>{pkg.description}</p>
                  <div className='flex items-baseline'>
                    <span className='text-3xl font-bold text-black'>
                      £{pkg.price}
                    </span>
                    <span className='text-black ml-1'>
                      /{pkg.tenure === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                </div>

                <ul className='space-y-4 mb-8 flex-grow'>
                  {pkg.features.map((feature) => (
                    <li key={feature} className='flex items-center gap-2'>
                      <svg
                        className='w-5 h-5 text-blue-600'
                        viewBox='0 0 20 20'
                        fill='currentColor'
                      >
                        <path
                          fillRule='evenodd'
                          d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                          clipRule='evenodd'
                        />
                      </svg>
                      <span className='text-black'>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() =>
                    subscriptions.length > 0 &&
                    subscriptions[0]?.status === 'active'
                      ? handleUpgrade(pkg.price_id)
                      : handleCheckout(pkg.price_id)
                  }
                  disabled={isCurrent || checkoutLoading || upgradeLoading}
                  className={`w-full py-2 px-4 rounded-full border-2 transform hover:scale-105 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed ${
                    isCurrent
                      ? 'bg-gray-100 text-gray-400 border-gray-200'
                      : isProPlan
                      ? 'bg-blue-600 text-white border-blue-600 hover:bg-black hover:text-white hover:border-black'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-black hover:text-white hover:border-black'
                  }`}
                >
                  {subscriptions.length === 0 ||
                  subscriptions[0]?.status !== 'active'
                    ? 'Select'
                    : isCurrent
                    ? 'Selected'
                    : isUpgrade
                    ? upgradeLoading
                      ? 'Processing...'
                      : 'Upgrade'
                    : checkoutLoading
                    ? 'Processing...'
                    : 'Select'}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
}
