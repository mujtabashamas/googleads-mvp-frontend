'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card2';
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
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { X } from 'lucide-react';
import {NEXT_PUBLIC_STRIPE_KEY} from '@/config';
 
if (!NEXT_PUBLIC_STRIPE_KEY) {
  throw new Error('Missing Stripe key');
}

const stripePromise = loadStripe(NEXT_PUBLIC_STRIPE_KEY);

// AddPaymentForm component for Stripe logic
function AddPaymentForm({ onCancel, onSuccess, paymentError, setPaymentError, paymentLoading, setPaymentLoading }) {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentLoading(true);
    setPaymentError(null);
    try {
      if (!stripe || !elements) throw new Error('Stripe is not ready');
      const { error: submitError } = await elements.submit();
      if (submitError) throw submitError;
      const { error: confirmError } = await stripe.confirmSetup({
        elements,
        confirmParams: { return_url: window.location.href },
      });
      if (confirmError) throw confirmError;
      onSuccess();
    } catch (err) {
      setPaymentError(err.message);
    } finally {
      setPaymentLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="p-4 bg-white rounded-lg border border-[#1b1aff]">
        <PaymentElement className="payment-element" />
      </div>
      {paymentError && (
        <div className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{paymentError}</div>
      )}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1 text-[#1b1aff] hover:text-[#3535ff] transition-colors rounded-md text-sm border border-[#1b1aff] bg-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={paymentLoading || !stripe || !elements}
          className="px-3 py-1 bg-[#1b1aff] text-white rounded-md hover:bg-[#3535ff] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        >
          {paymentLoading ? 'Processing...' : 'Add Payment'}
        </button>
      </div>
    </form>
  );
}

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
    if(response.data){
      setPaymentMethods(response.data);
    }
    } catch (error) {
      console.error('Error fetching payment methods:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPaymentClick = async () => {
    try {
      const response = await addPaymentMethod();
      if(response.data){
        setPaymentSecret(response.data.secret);
      }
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
      <div className='max-w-7xl mx-auto mb-8 flex items-center'>
        <div className='flex-1'>
          <h1 className='text-3xl font-bold text-gray-900'>Payment Methods</h1>
          <p className='text-gray-500 mt-2'>
            Manage your saved payment methods
          </p>
        </div>
        <div className='flex items-center justify-end'>
          <Button
            onClick={handleAddPaymentClick}
            className='bg-[#1b1aff] hover:bg-[#3535ff] cursor-pointer text-white px-3 py-1.5 rounded-md flex items-center gap-1.5 text-base font-medium h-9 w-auto min-w-0 shadow-none'
            style={{ boxShadow: 'none' }}
          >
            <FaPlus size={16} />
            Add
          </Button>
        </div>
      </div>

      {/* Stripe Add Payment Element - Inline, No Modal */}
      {paymentSecret && (
        <div className='max-w-xl mx-auto mb-8 p-6 bg-blue-50 border border-[#1b1aff] rounded-xl shadow'>
          <Elements
            stripe={stripePromise}
            options={{
              clientSecret: paymentSecret,
              appearance: {
                theme: 'stripe',
                variables: {
                  colorPrimary: '#1b1aff',
                  colorBackground: '#ffffff',
                  colorText: '#1b1aff',
                  colorDanger: '#df1b41',
                  fontFamily: 'system-ui, sans-serif',
                  spacingUnit: '6px',
                  borderRadius: '8px',
                },
                rules: {
                  '.Label': {
                    color: '#1b1aff'
                  },
                  '.Input': {
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)'
                  },
                  '.Input:focus': {
                    border: '1px solid #1b1aff',
                    boxShadow: '0 0 0 1px #1b1aff'
                  }
                }
              },
            }}
          >
            <AddPaymentForm
              onCancel={() => {
                setPaymentSecret(null);
                setPaymentError(null);
              }}
              onSuccess={() => {
                setPaymentSecret(null);
                fetchPaymentMethods();
              }}
              paymentError={paymentError}
              setPaymentError={setPaymentError}
              paymentLoading={paymentLoading}
              setPaymentLoading={setPaymentLoading}
            />
          </Elements>
        </div>
      )}

      <Card className='max-w-7xl mx-auto shadow-sm  border-gray-300'>
        <CardContent className='p-6'>
          <div className='space-y-3'>
            {paymentMethods.map((method) => (
              <div
                key={method._id}
                className='flex items-center p-4 border border-gray-300 bg-white rounded-xl transition-all duration-200 hover:border-blue-200 hover:bg-blue-50/30'
              >
                {/* Card Info */}
                <div className='flex-1 flex items-center space-x-6'>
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
                  <div className='flex items-center justify-end shrink-0'>
                    <Button
                      variant='ghost'
                      size='icon'
                      onClick={() => handleRemove(method._id)}
                      className='text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-0 rounded-full transition-colors duration-200 inline-flex items-center justify-center'
                      style={{ width: '32px', height: '32px', minWidth: '0' }}
                    >
                      <Trash2 className='w-4 h-4 cursor-pointer' />
                    </Button>
                  </div>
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
    </div>
  );
}
