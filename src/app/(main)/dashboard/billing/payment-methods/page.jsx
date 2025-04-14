'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  getPaymentMethods,
  addPaymentMethod,
  updatePaymentMethod,
  removePaymentMethod
} from '@/lib/api-clients/billing';

export default function PaymentMethodsPage() {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);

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
    try {
      const response = await addPaymentMethod();
      // Here you would typically use the client_secret to handle the card setup
      // using Stripe Elements or Stripe.js
      console.log('Setup payment method:', response.data.secret);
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
    if (!window.confirm('Are you sure you want to remove this payment method?')) {
      return;
    }

    try {
      await removePaymentMethod(id);
      await fetchPaymentMethods();
    } catch (error) {
      console.error('Error removing payment method:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Payment Methods</h1>
        <Button onClick={handleAddCard}>
          Add New Card
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Saved Payment Methods</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <div
                key={method._id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  {/* Card Icon based on brand */}
                  <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center">
                    {method.brand.toUpperCase()}
                  </div>

                  <div>
                    <p className="font-medium">
                      •••• •••• •••• {method.last4}
                    </p>
                    <p className="text-sm text-gray-500">
                      Expires {method.expMonth}/{method.expYear}
                    </p>
                  </div>

                  {method.current && (
                    <span className="ml-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Default
                    </span>
                  )}
                </div>

                <div className="flex space-x-2">
                  {!method.current && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleMakeDefault(method._id)}
                    >
                      Make Default
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemove(method._id)}
                    disabled={method.current}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}

            {paymentMethods.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                No payment methods added yet
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Note: You would need to add Stripe Elements or a similar payment form component here */}
      {/* for the actual card input when adding a new payment method */}
    </div>
  );
} 