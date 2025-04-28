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
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { CalendarIcon, ClockIcon, CheckCircleIcon, XCircleIcon, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
export default function SubscriptionsPage() {
  const [subscription, setSubscription] = useState(null);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [billingInterval, setBillingInterval] = useState('monthly');
  const [refresh, setRefresh] = useState(false);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
  const fetchData = async () => {
    try {
      const response = await getUserSubscriptions();
      if (response?.data) {
        setSubscription(response?.data?.subscription)
        if (response?.data?.package) {
          setSubscription(prev => ({
            ...prev,
            package: response?.data?.package
          }));
        }
      }

      const resp2 = await getPackages();
      if (resp2?.data) {
        setPackages(resp2?.data);
      }
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const handleCheckout = async (priceId) => {
    setLoading(true);
    try {
      const response = await createCheckoutSession(priceId);
      if (!response?.data) {
        toast.error(response?.message);
        return;
      }

      if (response?.data?.checkoutUrl) {
        window.location.href = response?.data?.checkoutUrl;
      }
    } catch (error) {
      console.error('Error creating checkout session:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpgrade = async (priceId) => {
    setLoading(true);
    try {
      const response = await updateSubscription(priceId);
      if (!response?.data) {
        toast.error(response?.message);
        return;
      }

      toast.success(response?.message);
      await sleep(1000);
      setRefresh(!refresh);
    } catch (error) {
      console.error('Error upgrading subscription:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription?')) {
      return;
    }

    setLoading(true);
    try {
      const response = await cancelSubscription();
      if (!response?.data) {
        toast.error(response?.message);
        return;
      }

      toast.success(response?.message);
      setSubscription(null);
      setRefresh(!refresh);
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      alert(error.message || 'Failed to cancel subscription');
    } finally {
      setLoading(false);
    }
  };

  const isCurrentPlan = (pkg) => {
    return subscription?.plan.id === pkg.price_id;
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
      {subscription?.status === 'active' ? (
        <div className='max-w-7xl mx-auto mb-8'>
          <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:border-[#0A38C6] transition-all duration-300'>
            <div className='flex justify-between items-start mb-6'>
              <h2 className='text-2xl font-bold text-gray-900'>
                Current Subscription
              </h2>
              <div className='flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-full'>
                <div className='w-2 h-2 rounded-full bg-emerald-500 animate-pulse'></div>
                <span className='text-sm font-medium text-emerald-700 capitalize'>
                  {subscription.status}
                </span>
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              {/* Plan Details */}
              <div className='space-y-6'>
                <div>
                  <h3 className='text-3xl font-bold text-[#0A38C6] mb-2'>
                    {subscription.package?.name || subscription.plan.name}
                  </h3>
                  <div className='flex items-baseline space-x-2'>
                    <span className='text-3xl font-bold text-gray-900'>
                      £{subscription.plan.amount}
                    </span>
                    <span className='text-gray-600'>
                      /{subscription.plan.interval}
                    </span>
                  </div>
                  {subscription.package?.description && (
                    <p className='mt-2 text-gray-600'>{subscription.package.description}</p>
                  )}
                </div>

                <div className='space-y-3'>
                  <div className='flex items-center space-x-2 text-gray-600'>
                    <CalendarIcon className='w-5 h-5' />
                    <span>Started: {formatDate(subscription.currentPeriod.start)}</span>
                  </div>
                  <div className='flex items-center space-x-2 text-gray-600'>
                    <ClockIcon className='w-5 h-5' />
                    <span>Next billing: {formatDate(subscription.currentPeriod.end)}</span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className='bg-gray-50 rounded-xl p-6'>
                <h4 className='text-lg font-semibold text-gray-900 mb-4'>Included Features</h4>
                {subscription?.package?.features?.length > 0 ? (
                  <ul className='space-y-3'>
                    {subscription.package.features.map((feature, index) => (
                      <li key={index} className='flex items-center space-x-3'>
                        <CheckCircleIcon className='w-5 h-5 text-[#0A38C6]' />
                        <span className='text-gray-700'>{feature}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className='text-center py-4'>
                    <p className='text-gray-500'>No features available for this plan</p>
                  </div>
                )}
              </div>
            </div>

            <div className='mt-8 pt-6 border-t border-gray-100'>
              <Button
                onClick={handleCancelSubscription}
                disabled={loading}
                className='bg-white hover:bg-red-50 text-red-600 border-2 border-red-200 hover:border-red-300 px-6 py-2.5 rounded-xl transition-all duration-200 w-full sm:w-auto flex items-center justify-center space-x-2'
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <XCircleIcon className="w-5 h-5" />
                    <span>Cancel Subscription</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className='max-w-7xl mx-auto mb-8'>
          <div className='bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center'>
            <div className='max-w-md mx-auto'>
              <XCircleIcon className='w-12 h-12 text-gray-400 mx-auto mb-4' />
              <h2 className='text-2xl font-bold text-gray-900 mb-2'>No Active Subscription</h2>
              <p className='text-gray-600 mb-6'>
                Choose a plan below to get started with our services and unlock all features.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Billing Interval Toggle */}
      <div className='max-w-7xl mx-auto mb-8'>
        <div className='flex justify-center gap-2'>
          <button
            onClick={() => setBillingInterval('monthly')}
            className={`px-6 py-2 rounded-xl transition-colors duration-200 ${billingInterval === 'monthly'
              ? 'bg-[#0A38C6] text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingInterval('yearly')}
            className={`px-6 py-2 rounded-xl transition-colors duration-200 ${billingInterval === 'yearly'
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
            const isUpgrade = subscription && !isCurrent;

            return (
              <div
                key={pkg.price_id}
                className={`flex flex-col p-6 bg-white rounded-xl shadow-sm transition-all duration-200 ${isProPlan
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
                  className={`-mx-6 -mt-6 mb-8 p-6 rounded-t-xl ${isProPlan ? 'bg-[#0A38C6]' : 'bg-gray-50'
                    }`}
                >
                  <h3
                    className={`text-xl font-bold mb-2 ${isProPlan ? 'text-white' : 'text-gray-900'
                      }`}
                  >
                    {pkg.name.charAt(0).toUpperCase() + pkg.name.slice(1)}
                  </h3>
                  <p
                    className={`mb-4 ${isProPlan ? 'text-white/90' : 'text-gray-600'
                      }`}
                  >
                    {pkg.description}
                  </p>
                  <div className='flex items-baseline'>
                    <span
                      className={`text-3xl font-bold ${isProPlan ? 'text-white' : 'text-gray-900'
                        }`}
                    >
                      £{pkg.price}
                    </span>
                    <span
                      className={`ml-1 ${isProPlan ? 'text-white/90' : 'text-gray-600'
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
                        className={`w-5 h-5 ${isProPlan ? 'text-[#0A38C6]' : 'text-black'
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
                    subscription?.status === 'active'
                      ? handleUpgrade(pkg.price_id)
                      : handleCheckout(pkg.price_id)
                  }
                  disabled={isCurrent || loading}
                  className={`w-full py-3 px-4 rounded-xl font-medium transition-all duration-200 ${isCurrent
                    ? 'bg-gray-100 text-gray-400 border-2 border-gray-200'
                    : isProPlan
                      ? 'bg-[#0A38C6] text-white hover:bg-blue-500 shadow-sm'
                      : 'bg-white border-2  border-gray-200 text-black hover:bg-[#0A38C6] hover:text-white shadow-sm'
                    }`}
                >
                  {!subscription || subscription?.status !== 'active'
                    ? 'Select'
                    : isCurrent
                      ? 'Current Plan'
                      : isUpgrade
                        ? loading
                          ? 'Processing...'
                          : 'Upgrade'
                        : loading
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
