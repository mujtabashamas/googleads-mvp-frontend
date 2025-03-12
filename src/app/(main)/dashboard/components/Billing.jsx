'use client';
import React, { useState, useEffect } from 'react';
import {
  FaCoins,
  FaCrown,
  FaRegClock,
  FaRegCalendarAlt,
  FaFileInvoice,
  FaCreditCard,
  FaDownload,
  FaTimes,
  FaEdit,
  FaCheck,
} from 'react-icons/fa';
import Button from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

// Commented out API imports (Uncomment if available)
// import { getCustomerDetails, getPaymentMethods, getInvoices, getSubscriptionDetails, cancelSubscription, updateCustomerDetails } from '@/lib/api-clients/billing';

export default function Billing() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isEditingBilling, setIsEditingBilling] = useState(false);
  const [billingDetails, setBillingDetails] = useState({
    companyName: '',
    taxNumber: '',
    address: '',
    zipcode: '',
    city: '',
    country: '',
    name: '',
    email: '',
    phone: '',
  });
  const [invoices, setInvoices] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [activeSubscription, setActiveSubscription] = useState(null);

  // Format timestamp to date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleDateString();
  };

  // Format currency amount (converts cents to euros)
  const formatAmount = (amount, currency) => {
    if (!amount) return 'N/A';
    const value = amount / 100;
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: currency?.toUpperCase() || 'EUR',
    }).format(value);
  };

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Uncomment these API calls if available
        /*
        const [customerData, invoiceData, subscriptionData] = await Promise.all([
          getCustomerDetails(),
          getInvoices(),
          getSubscriptionDetails(),
        ]);

        setBillingDetails({
          companyName: customerData?.companyName || '',
          taxNumber: customerData?.taxNumber || '',
          address: customerData?.address || '',
          zipcode: customerData?.zipcode || '',
          city: customerData?.city || '',
          country: customerData?.country || '',
          email: customerData?.email || '',
          phone: customerData?.phone || '',
        });

        setInvoices(invoiceData);
        setSubscription(subscriptionData);
        setActiveSubscription(subscriptionData?.find((sub) => sub.status === 'active'));
        */
      } catch (error) {
        toast.error("Couldn't load billing data");
      }
    };

    fetchData();
  }, []);

  const handleCancelSubscription = async () => {
    setIsCancelling(true);
    try {
      // Uncomment if API call is available
      // await cancelSubscription(subscription?.subscriptionId);
      toast.success('Subscription cancelled');
      // Refresh subscription data
      /*
      const subscriptionData = await getSubscriptionDetails();
      setSubscription(subscriptionData);
      */
    } catch (error) {
      console.error(error);
      toast.error('Failed to cancel subscription');
    } finally {
      setIsCancelling(false);
    }
  };

  const renderCurrentPlan = () => {
    const isActive = subscription?.status === 'active';

    return (
      <div className='bg-blue-50 p-6 rounded-lg mb-6'>
        <div className='flex flex-col md:flex-row justify-between gap-6'>
          <div>
            <h3 className='text-xl font-semibold text-blue-900 mb-2'>
              Current Plan
            </h3>
            <div className='space-y-2'>
              <p className='text-blue-700 text-2xl font-medium'>
                {user?.package?.name || 'Free Plan'}
              </p>
              {activeSubscription && (
                <>
                  <p className='text-blue-600'>
                    {user?.package?.price || '0'}€ / month
                  </p>
                  <p className='text-blue-600 font-medium'>
                    {user?.package?.credits || '0'} Credits
                  </p>
                </>
              )}
            </div>
            {activeSubscription && (
              <div className='mt-4 space-y-1'>
                <p className='text-sm text-blue-600'>
                  <span className='font-medium'>Status:</span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {activeSubscription?.status}
                  </span>
                </p>
                <p className='text-sm text-blue-600'>
                  <span className='font-medium'>Renewal Date:</span>{' '}
                  {formatDate(activeSubscription?.currentPeriodEnd)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='p-6 bg-white shadow-lg rounded-lg flex-1 min-h-[80vh] overflow-auto'>
      {renderCurrentPlan()}

      {/* Billing Cycle */}
      <div className='bg-gray-50 p-6 rounded-lg'>
        <h3 className='text-lg font-semibold text-gray-800'>Billing Cycle</h3>
        <div className='space-y-2'>
          <p className='text-sm text-gray-600'>
            Next Billing Date:{' '}
            {formatDate(activeSubscription?.currentPeriodEnd)}
          </p>
          <p className='text-sm text-gray-600'>
            Amount: {formatAmount(user?.package?.price, 'eur')} / month
          </p>
        </div>
      </div>

      {/* Invoices Section */}
      <div className='mt-8'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>Invoices</h3>
        <div className='bg-white border border-gray-200 rounded-lg overflow-hidden'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Date
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Amount
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Status
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-200'>
              {invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <tr key={invoice._id}>
                    <td className='px-6 py-4'>
                      {formatDate(invoice.createdAt)}
                    </td>
                    <td className='px-6 py-4'>
                      {formatAmount(invoice.amountPaid, 'eur')}
                    </td>
                    <td className='px-6 py-4'>{invoice.status}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='3' className='text-center py-4 text-gray-500'>
                    No invoices found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
