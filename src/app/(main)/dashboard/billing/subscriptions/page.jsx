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
    <div className='w-full min-h-screen bg-white p-8 mt-2 rounded-2xl'>
      <div className='max-w-7xl mx-auto mb-8'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>Subscriptions</h1>
          <p className='text-gray-500 mt-2'>
            Manage your subscription plans and billing
          </p>
        </div>
      </div>

      {/* Current Subscription */}
      {subscriptions[0]?.status === 'active' && (
        <div className='max-w-7xl mx-auto mb-8'>
          <div className='bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-[#0A38C6] transition-all duration-200'>
            <h2 className='text-xl font-semibold mb-4 text-gray-900'>
              Current Subscription
            </h2>
            {subscriptions.length > 0 ? (
              <div className='space-y-4'>
                <div className='flex justify-between items-start'>
                  <div>
                    <p className='text-2xl font-bold text-gray-900'>
                      {subscriptions[0].plan.name}
                    </p>
                    <p className='text-lg text-gray-600'>
                      ${subscriptions[0].plan.amount}/
                      {billingInterval === 'monthly' ? 'month' : 'year'}
                    </p>
                  </div>
                  <div className='text-right'>
                    <p className='text-sm font-medium text-gray-900'>Status</p>
                    <p className='text-sm text-gray-600'>
                      {subscriptions[0].status}
                    </p>
                  </div>
                </div>
                <div className='space-y-2'>
                  <p className='text-sm text-gray-600'>
                    Started: {formatDate(subscriptions[0].currentPeriod.start)}
                  </p>
                  <p className='text-sm text-gray-600'>
                    Next billing:{' '}
                    {formatDate(subscriptions[0].currentPeriod.end)}
                  </p>
                </div>
                <div className='pt-4'>
                  <Button
                    onClick={handleCancelSubscription}
                    disabled={cancelLoading}
                    className='bg-red-600 hover:bg-black text-white px-6 py-2 rounded-xl transition-colors duration-200 w-full sm:w-auto'
                  >
                    {cancelLoading ? 'Cancelling...' : 'Cancel Subscription'}
                  </Button>
                </div>
              </div>
            ) : (
              <p className='text-gray-600'>No active subscription</p>
            )}
          </div>
        </div>
      )}

      {/* Billing Interval Toggle */}
      <div className='max-w-7xl mx-auto mb-8'>
        <div className='flex justify-center gap-2'>
          <button
            onClick={() => setBillingInterval('monthly')}
            className={`px-6 py-2 rounded-xl transition-colors duration-200 ${
              billingInterval === 'monthly'
                ? 'bg-[#0A38C6] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingInterval('yearly')}
            className={`px-6 py-2 rounded-xl transition-colors duration-200 ${
              billingInterval === 'yearly'
                ? 'bg-[#0A38C6] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      {/* Available Plans */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
        {packages
          .filter((pkg) => pkg.tenure === billingInterval)
          .map((pkg, index) => {
            const isProPlan = pkg.name.toLowerCase() === 'pro';
            const isCurrent = isCurrentPlan(pkg);
            const isUpgrade = subscriptions.length > 0 && !isCurrent;

            return (
              <div
                key={pkg.price_id}
                className={`flex flex-col p-6 bg-white rounded-xl shadow-sm transition-all duration-200 ${
                  isProPlan
                    ? 'border-2 border-[#0A38C6] shadow-lg relative scale-105 z-10'
                    : 'border border-gray-200 hover:border-[#0A38C6]'
                }`}
              >
                {isProPlan && (
                  <div className='absolute -top-3 left-1/2 transform -translate-x-1/2'>
                    <span className='bg-[#0A38C6] text-white px-4 py-1 rounded-full text-sm font-medium'>
                      Most Popular
                    </span>
                  </div>
                )}
                <div
                  className={`-mx-6 -mt-6 mb-8 p-6 rounded-t-xl ${
                    isProPlan ? 'bg-[#0A38C6]' : 'bg-gray-50'
                  }`}
                >
                  <h3
                    className={`text-xl font-bold mb-2 ${
                      isProPlan ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {pkg.name.charAt(0).toUpperCase() + pkg.name.slice(1)}
                  </h3>
                  <p
                    className={`mb-4 ${
                      isProPlan ? 'text-white/90' : 'text-gray-600'
                    }`}
                  >
                    {pkg.description}
                  </p>
                  <div className='flex items-baseline'>
                    <span
                      className={`text-3xl font-bold ${
                        isProPlan ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      £{pkg.price}
                    </span>
                    <span
                      className={`ml-1 ${
                        isProPlan ? 'text-white/90' : 'text-gray-600'
                      }`}
                    >
                      /{pkg.tenure === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                </div>

                <ul className='space-y-4 mb-8 flex-grow'>
                  {pkg.features.map((feature) => (
                    <li key={feature} className='flex items-center gap-2'>
                      <svg
                        className={`w-5 h-5 ${
                          isProPlan ? 'text-[#0A38C6]' : 'text-black'
                        }`}
                        viewBox='0 0 20 20'
                        fill='currentColor'
                      >
                        <path
                          fillRule='evenodd'
                          d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                          clipRule='evenodd'
                        />
                      </svg>
                      <span className='text-gray-700'>{feature}</span>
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
                  className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                    isCurrent
                      ? 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                      : isProPlan
                      ? 'bg-[#0A38C6] text-white hover:bg-blue-500 shadow-sm'
                      : 'bg-white border-2  border-gray-200 text-black hover:bg-[#0A38C6] hover:text-white shadow-sm'
                  }`}
                >
                  {subscriptions.length === 0 ||
                  subscriptions[0]?.status !== 'active'
                    ? 'Select'
                    : isCurrent
                    ? 'Current Plan'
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
