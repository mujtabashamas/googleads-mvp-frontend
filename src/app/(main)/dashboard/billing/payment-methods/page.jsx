'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/Button';
import {
  getPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  removePaymentMethod,
} from '@/lib/api-clients/billing';
import { Loading } from '@/components/ui/loading';
import { CreditCard, Trash2 } from 'lucide-react';
import { FaPlus } from 'react-icons/fa';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement } from '@stripe/react-stripe-js';
import { X } from 'lucide-react';

const stripePromise = loadStripe(
  'REDACTED'
);

export default function PaymentMethodsPage() {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentCardId, setCurrentCardId] = useState(null);
  const [showAddPayment, setShowAddPayment] = useState(false);
  const [paymentSecret, setPaymentSecret] = useState(null);
  const [paymentError, setPaymentError] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    try {
      const response = await getPaymentMethods();
      setPaymentMethods(response.data);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPaymentClick = async () => {
    try {
      const response = await addPaymentMethod();
      setPaymentSecret(response.data.secret);
      setShowAddPayment(true);
    } catch (error) {
      console.error('Error initializing payment:', error);
      alert('Failed to initialize payment form. Please try again.');
    }
  };

  const handleRemove = async (paymentId) => {
    console.log(paymentId);

    const response = await removePaymentMethod(paymentId);

    if (response.data) {
      const newpayments = paymentMethods.filter(
        (payments) => payments._id != paymentId
      );
      setPaymentMethods(newpayments);
    }

    console.log(response);
  };
  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Loading />
      </div>
    );
  }

  return (
    <div className='w-full min-h-screen bg-white p-8 mt-2 rounded-2xl'>
      {/* Header with Add Button */}
      <div className='max-w-7xl mx-auto mb-8 flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>Payment Methods</h1>
          <p className='text-gray-500 mt-2'>
            Manage your saved payment methods
          </p>
        </div>
        <Button
          onClick={handleAddPaymentClick}
          className='bg-[#4a90e2] hover:bg-[#357abd] cursor-pointer text-white px-6 py-2 rounded-xl flex items-center gap-2'
        >
          <FaPlus size={16} />
          Add Payment Method
        </Button>
      </div>

      <Card className='max-w-7xl mx-auto shadow-sm  border-gray-300'>
        <CardContent className='p-6'>
          <div className='space-y-3'>
            {paymentMethods.map((method) => (
              <div
                key={method._id}
                className='flex items-center justify-between p-4 border border-gray-300 bg-white rounded-xl transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/30'
              >
                {/* Card Info */}
                <div className='flex items-center space-x-6'>
                  {/* Card Icon */}
                  <div className='w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center'>
                    <CreditCard className='w-5 h-5 text-blue-600' />
                  </div>

                  {/* Card Details */}
                  <div>
                    <div className='flex items-center space-x-3'>
                      <p className='text-base font-semibold text-gray-900'>
                        {method.brand.charAt(0).toUpperCase() +
                          method.brand.slice(1)}{' '}
                        •••• {method.last4}
                      </p>
                      {method.current && (
                        <span className='px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800'>
                          Default
                        </span>
                      )}
                    </div>
                    <p className='text-sm text-gray-500'>
                      Expires {String(method.expMonth).padStart(2, '0')}/
                      {method.expYear}
                    </p>
                  </div>
                </div>

                {/* Delete Action */}
                {!method.current && (
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => handleRemove(method._id)}
                    className='text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-lg transition-colors duration-200'
                  >
                    <Trash2 className='w-5 h-5 cursor-pointer' />
                  </Button>
                )}
              </div>
            ))}

            {paymentMethods.length === 0 && (
              <div className='text-center py-12'>
                <div className='w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center'>
                  <CreditCard className='w-8 h-8 text-gray-400' />
                </div>
                <h3 className='text-lg font-medium text-gray-900 mb-1'>
                  No payment methods
                </h3>
                <p className='text-gray-500 text-sm'>
                  Add a payment method to get started
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Payment Method Modal */}
      {showAddPayment && paymentSecret && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
          <div className='bg-white p-8 rounded-xl shadow-lg w-full max-w-md mx-4'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-xl font-semibold text-[#4a90e2]'>
                Add Payment Method
              </h2>
              <button
                onClick={() => {
                  setShowAddPayment(false);
                  setPaymentSecret(null);
                  setPaymentError(null);
                }}
                className='text-[#4a90e2] hover:text-[#357abd] transition-colors'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            <Elements
              stripe={stripePromise}
              options={{
                clientSecret: paymentSecret,
                appearance: {
                  theme: 'stripe',
                  variables: {
                    colorPrimary: '#4a90e2',
                    colorBackground: '#ffffff',
                    colorText: '#4a90e2',
                    colorDanger: '#df1b41',
                    fontFamily: 'system-ui, sans-serif',
                    spacingUnit: '6px',
                    borderRadius: '8px',
                  },
                  rules: {
                    '.Label': {
                      color: '#4a90e2'
                    },
                    '.Input': {
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)'
                    },
                    '.Input:focus': {
                      border: '1px solid #4a90e2',
                      boxShadow: '0 0 0 1px #4a90e2'
                    }
                  }
                },
              }}
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const stripe = await stripePromise;
                  const elements = stripe.elements();

                  setPaymentLoading(true);
                  setPaymentError(null);

                  try {
                    const { error: submitError } = await elements.submit();
                    if (submitError) {
                      throw submitError;
                    }

                    const { error: confirmError } = await stripe.confirmSetup({
                      elements,
                      confirmParams: {
                        return_url: window.location.href,
                      },
                    });

                    if (confirmError) {
                      throw confirmError;
                    }

                    setShowAddPayment(false);
                    setPaymentSecret(null);
                    fetchPaymentMethods();
                  } catch (err) {
                    setPaymentError(err.message);
                  } finally {
                    setPaymentLoading(false);
                  }
                }}
                className='space-y-6'
              >
                <div className='p-4 bg-gray-50 rounded-lg'>
                  <PaymentElement className='payment-element' />
                </div>
                {paymentError && (
                  <div className='text-red-600 text-sm bg-red-50 p-3 rounded-lg'>{paymentError}</div>
                )}
                <div className='flex justify-end gap-3'>
                  <button
                    type='button'
                    onClick={() => {
                      setShowAddPayment(false);
                      setPaymentSecret(null);
                      setPaymentError(null);
                    }}
                    className='px-4 py-2 text-[#4a90e2] hover:text-[#357abd] transition-colors rounded-lg'
                  >
                    Cancel
                  </button>
                  <button
                    type='submit'
                    disabled={paymentLoading}
                    className='px-4 py-2 bg-[#4a90e2] text-white rounded-lg hover:bg-[#357abd] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    {paymentLoading ? 'Processing...' : 'Add Payment Method'}
                  </button>
                </div>
              </form>
            </Elements>
          </div>
        </div>
      )}
    </div>
  );
}
