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
import { useAuth } from '@/context/AuthContext';
import {
  FaCreditCard,
  FaCalendarAlt,
  FaFileInvoice,
  FaWallet,
} from 'react-icons/fa';

export default function BillingOverviewPage() {
  const [subscription, setSubscription] = useState(null);
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, refreshUser } = useAuth();
  const [customerDetails, setCustomerDetails] = useState({
    address: user.address,
    zipcode: user.zipcode,
    city: user.city,
    country: user.country,
  });
  const [isEditing, setIsEditing] = useState(false);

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
      await updateCustomerDetails(customerDetails);
      // setCustomerDetails(editedDetails);
      await refreshUser();
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating customer details:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='space-y-8 p-8 bg-gray-50 min-h-screen'>
      <div className='flex justify-between items-center'>
        <h1 className='text-3xl font-bold text-gray-800'>Billing Overview</h1>
      </div>

      {/* Analytics Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {/* Current Payment Card */}
        <Card className='bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <FaWallet className='text-blue-600' size={20} />
              <CardTitle className='text-lg text-gray-700'>
                Current Payment
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold text-gray-900'>
              ${subscription?.plan?.amount || 0}
            </p>
            <p className='text-sm text-gray-500 mt-1'>
              {subscription?.plan?.interval || 'N/A'}
            </p>
          </CardContent>
        </Card>

        {/* Next Payment Card */}
        <Card className='bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <FaCalendarAlt className='text-blue-600' size={20} />
              <CardTitle className='text-lg text-gray-700'>
                Next Payment
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold text-gray-900'>
              {subscription?.currentPeriod?.end
                ? formatDate(subscription.currentPeriod.end)
                : 'N/A'}
            </p>
            <p className='text-sm text-gray-500 mt-1'>Due Date</p>
          </CardContent>
        </Card>

        {/* Last Invoice Card */}
        <Card className='bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <FaFileInvoice className='text-blue-600' size={20} />
              <CardTitle className='text-lg text-gray-700'>
                Last Invoice
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold text-gray-900'>
              ${recentInvoices[0]?.amountPaid / 100 || 0}
            </p>
            <p className='text-sm text-gray-500 mt-1'>
              {recentInvoices[0]?.createdAt
                ? formatDate(recentInvoices[0].createdAt)
                : 'N/A'}
            </p>
          </CardContent>
        </Card>

        {/* Current Payment Method Card */}
        <Card className='bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <FaCreditCard className='text-blue-600' size={20} />
              <CardTitle className='text-lg text-gray-700'>
                Payment Method
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold text-gray-900'>Card</p>
            <p className='text-sm text-gray-500 mt-1'>•••• •••• •••• 4242</p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Details Section */}
      <div className='mt-8'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-2xl font-bold text-gray-800'>Billing Details</h2>
          {!isEditing ? (
            <Button
              onClick={handleEdit}
              className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300'
            >
              Edit
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              className='bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300'
            >
              Save
            </Button>
          )}
        </div>

        <div className='bg-white p-8 rounded-xl shadow-lg'>
          {isEditing ? (
            <div className='space-y-6 max-w-2xl'>
              <div className='space-y-2'>
                <label className='text-base font-semibold text-gray-800'>
                  Address
                </label>
                <Input
                  name='address'
                  value={customerDetails.address}
                  onChange={handleInputChange}
                  className='bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-base font-semibold text-gray-800'>
                  Zipcode
                </label>
                <Input
                  name='zipcode'
                  value={customerDetails.zipcode}
                  onChange={handleInputChange}
                  className='bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-base font-semibold text-gray-800'>
                  City
                </label>
                <Input
                  name='city'
                  value={customerDetails.city}
                  onChange={handleInputChange}
                  className='bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                />
              </div>
              <div className='space-y-2'>
                <label className='text-base font-semibold text-gray-800'>
                  Country
                </label>
                <Input
                  name='country'
                  value={customerDetails.country}
                  onChange={handleInputChange}
                  className='bg-white border-gray-300 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                />
              </div>
            </div>
          ) : (
            <div className='space-y-6 max-w-2xl'>
              <div className='space-y-2'>
                <p className='text-base font-semibold text-gray-800'>Address</p>
                <p className='text-gray-700'>{customerDetails.address}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-base font-semibold text-gray-800'>Zipcode</p>
                <p className='text-gray-700'>{customerDetails.zipcode}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-base font-semibold text-gray-800'>City</p>
                <p className='text-gray-700'>{customerDetails.city}</p>
              </div>
              <div className='space-y-2'>
                <p className='text-base font-semibold text-gray-800'>Country</p>
                <p className='text-gray-700'>{customerDetails.country}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
