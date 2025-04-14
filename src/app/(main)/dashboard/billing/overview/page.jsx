'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getUserSubscriptions,
  getUserInvoices,
  getCustomerDetails,
  updateCustomerDetails,
} from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function BillingOverviewPage() {
  const [subscription, setSubscription] = useState(null);
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerDetails, setCustomerDetails] = useState({
    address: '',
    zipcode: '',
    city: '',
    country: '',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedDetails, setEditedDetails] = useState({
    address: '',
    zipcode: '',
    city: '',
    country: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [subscriptionRes, invoicesRes, customerRes] = await Promise.all([
          getUserSubscriptions(),
          getUserInvoices(),
          getCustomerDetails(),
        ]);
        // console.log(customerRes.data);

        setSubscription(subscriptionRes.data[0]);
        setRecentInvoices(invoicesRes.data.slice(0, 5));
        setCustomerDetails(customerRes.data);
        setEditedDetails(customerRes.data);
      } catch (error) {
        console.error('Error fetching billing overview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateCustomerDetails(editedDetails);
      setCustomerDetails(editedDetails);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating customer details:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='space-y-6 p-6'>
      <h1 className='text-3xl font-bold text-black'>Billing Overview</h1>

      {/* Analytics Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        {/* Current Payment Card */}
        <Card className='bg-white'>
          <CardHeader>
            <CardTitle className='text-lg text-black'>
              Current Payment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold text-black'>
              ${subscription?.plan?.amount || 0}
            </p>
            <p className='text-sm text-black'>
              {subscription?.plan?.interval || 'N/A'}
            </p>
          </CardContent>
        </Card>

        {/* Next Payment Card */}
        <Card className='bg-white'>
          <CardHeader>
            <CardTitle className='text-lg text-black'>Next Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold text-black'>
              {subscription?.currentPeriod?.end
                ? formatDate(subscription.currentPeriod.end)
                : 'N/A'}
            </p>
            <p className='text-sm text-black'>Due Date</p>
          </CardContent>
        </Card>

        {/* Last Invoice Card */}
        <Card className='bg-white'>
          <CardHeader>
            <CardTitle className='text-lg text-black'>Last Invoice</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold text-black'>
              ${recentInvoices[0]?.amountPaid / 100 || 0}
            </p>
            <p className='text-sm text-black'>
              {recentInvoices[0]?.createdAt
                ? formatDate(recentInvoices[0].createdAt)
                : 'N/A'}
            </p>
          </CardContent>
        </Card>

        {/* Current Payment Method Card */}
        <Card className='bg-white'>
          <CardHeader>
            <CardTitle className='text-lg text-black'>Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold text-black'>Card</p>
            <p className='text-sm text-black'>•••• •••• •••• 4242</p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Details Section */}
      <div className='mt-8'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-2xl font-bold text-black'>Billing Details</h2>
          {!isEditing ? (
            <Button
              onClick={handleEdit}
              style={{ backgroundColor: '#000000', color: '#ffffff' }}
            >
              Edit
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              style={{ backgroundColor: '#000000', color: '#ffffff' }}
            >
              Save
            </Button>
          )}
        </div>

        <div className='space-y-4 bg-white p-6 rounded-lg shadow'>
          {isEditing ? (
            <>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-black'>
                  Address
                </label>
                <Input
                  name='address'
                  value={editedDetails.address}
                  onChange={handleInputChange}
                  className='bg-white border border-gray-300'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-black'>
                  Zipcode
                </label>
                <Input
                  name='zipcode'
                  value={editedDetails.zipcode}
                  onChange={handleInputChange}
                  className='bg-white border border-gray-300'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-black'>City</label>
                <Input
                  name='city'
                  value={editedDetails.city}
                  onChange={handleInputChange}
                  className='bg-white border border-gray-300'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium text-black'>
                  Country
                </label>
                <Input
                  name='country'
                  value={editedDetails.country}
                  onChange={handleInputChange}
                  className='bg-white border border-gray-300'
                />
              </div>
            </>
          ) : (
            <>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-black'>Address</p>
                <p className='text-black'>{customerDetails.address}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-black'>Zipcode</p>
                <p className='text-black'>{customerDetails.zipcode}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-black'>City</p>
                <p className='text-black'>{customerDetails.city}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-sm font-medium text-black'>Country</p>
                <p className='text-black'>{customerDetails.country}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
