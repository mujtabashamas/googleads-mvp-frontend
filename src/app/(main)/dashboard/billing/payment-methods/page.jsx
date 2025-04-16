'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  getPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  removePaymentMethod,
} from '@/lib/api-clients/billing';
import { Loading } from '@/components/ui/loading';
import { CreditCard, Trash2 } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe('your_stripe_public_key'); // Replace with your Stripe public key

export default function PaymentMethodsPage() {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCard, setNewCard] = useState({
    number: '',
    expMonth: '',
    expYear: '',
    cvc: '',
  });
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentCardId, setCurrentCardId] = useState(null);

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

  const handleAddCard = async () => {
    const stripe = await stripePromise;

    // Create a payment method using the Stripe API
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: {
        number: newCard.number,
        exp_month: newCard.expMonth,
        exp_year: newCard.expYear,
        cvc: newCard.cvc,
      },
    });

    if (error) {
      console.error('Error adding payment method:', error);
      return;
    }

    // Call your backend to save the payment method
    try {
      const response = await addPaymentMethod(paymentMethod.id); // Pass the payment method ID to your backend
      console.log('Payment method added successfully:', response.data.secret);
      fetchPaymentMethods(); // Refresh the list after adding
    } catch (error) {
      console.error('Error adding payment method:', error);
    }
  };

  const handleMakeDefault = async (id) => {
    try {
      await updatePaymentMethod(id);
      await fetchPaymentMethods();
    } catch (error) {
      console.error('Error updating payment method:', error);
    }
  };

  const handleRemove = async (id) => {
    if (
      !window.confirm('Are you sure you want to remove this payment method?')
    ) {
      return;
    }

    try {
      await removePaymentMethod(id);
      await fetchPaymentMethods();
    } catch (error) {
      console.error('Error removing payment method:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isUpdating) {
      // Call updatePaymentMethod with the currentCardId and new card details
      await updatePaymentMethod(currentCardId, newCard);
      setIsUpdating(false);
      setCurrentCardId(null);
    } else {
      await handleAddCard();
    }
    setNewCard({ number: '', expMonth: '', expYear: '', cvc: '' }); // Reset form
  };

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Loading />
      </div>
    );
  }

  return (
    <div className='max-w-4xl mx-auto p-8 ml-7'>
      {/* Header */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900'>Payment Methods</h1>
        <p className='text-gray-500 mt-2'>Manage your saved payment methods</p>
      </div>

      {/* Add/Update Payment Method Form */}
      <form onSubmit={handleSubmit} className='mb-8'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <input
            type='text'
            placeholder='Card Number'
            value={newCard.number}
            onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
            required
            className='border border-gray-300 rounded p-2'
          />
          <input
            type='text'
            placeholder='Expiration Month (MM)'
            value={newCard.expMonth}
            onChange={(e) =>
              setNewCard({ ...newCard, expMonth: e.target.value })
            }
            required
            className='border border-gray-300 rounded p-2'
          />
          <input
            type='text'
            placeholder='Expiration Year (YYYY)'
            value={newCard.expYear}
            onChange={(e) =>
              setNewCard({ ...newCard, expYear: e.target.value })
            }
            required
            className='border border-gray-300 rounded p-2'
          />
          <input
            type='text'
            placeholder='CVC'
            value={newCard.cvc}
            onChange={(e) => setNewCard({ ...newCard, cvc: e.target.value })}
            required
            className='border border-gray-300 rounded p-2'
          />
        </div>
        <Button type='submit' className='mt-4'>
          {isUpdating ? 'Update Card' : 'Add Card'}
        </Button>
      </form>

      <Card className='shadow-sm'>
        <CardHeader className='bg-gray-50 border-b border-gray-100'>
          <CardTitle className='text-xl font-semibold text-gray-900'>
            Saved Cards
          </CardTitle>
        </CardHeader>
        <CardContent className='p-6'>
          <div className='space-y-4'>
            {paymentMethods.map((method) => (
              <div
                key={method._id}
                className='bg-white rounded-lg border border-gray-200 p-6 transition-all duration-200 hover:border-gray-300'
              >
                <div className='flex items-center justify-between'>
                  {/* Card Info */}
                  <div className='flex items-center space-x-6'>
                    {/* Card Icon */}
                    <div className='w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center'>
                      <CreditCard className='w-6 h-6 text-blue-600' />
                    </div>

                    {/* Card Details */}
                    <div className='space-y-1'>
                      <div className='flex items-center space-x-3'>
                        <p className='text-lg font-semibold text-gray-900'>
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

                  {/* Actions */}
                  <div className='flex items-center'>
                    {!method.current && (
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => handleRemove(method._id)}
                        className='text-red-600 hover:text-red-700 hover:bg-red-50'
                      >
                        <Trash2 className='w-5 h-5' />
                      </Button>
                    )}
                    {!method.current && (
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => {
                          // setNewCard({
                          //   number: method.brand + ' •••• ' + method.last4,
                          //   expMonth: method.expMonth,
                          //   expYear: method.expYear,
                          //   cvc: '', // CVC should not be pre-filled for security reasons
                          // });
                          // setIsUpdating(true);
                          updatePaymentMethod(method._id);
                          setCurrentCardId(method._id);
                        }}
                        className='text-blue-600 hover:text-blue-700'
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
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
