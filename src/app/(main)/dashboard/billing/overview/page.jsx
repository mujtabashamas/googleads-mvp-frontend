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
    address: '',
    zipcode: '',
    city: '',
    country: '',
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerDetails({
        address: user.address,
        zipcode: user.zipcode,
        city: user.city,
        country: user.country,
      });
    }
  }, [user]);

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
    <div className='w-full min-h-screen bg-white p-8 mt-2 rounded-2xl'>
      <div className='max-w-7xl mx-auto mb-8 flex justify-between items-center'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>Billing Overview</h1>
          <p className='text-gray-500 mt-2'>
            Manage your billing information and view payment history
          </p>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
        {/* Current Payment Card */}
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200 '>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <div className='w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaWallet className='text-[#0A38C6]' size={20} />
              </div>
              <CardTitle className='text-lg text-gray-900'>
                Current Plan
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
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <div className='w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaCalendarAlt className='text-[#0A38C6]' size={20} />
              </div>
              <CardTitle className='text-lg text-gray-900'>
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
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <div className='w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaFileInvoice className='text-[#0A38C6]' size={20} />
              </div>
              <CardTitle className='text-lg text-gray-900'>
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
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-2'>
            <div className='flex items-center space-x-2'>
              <div className='w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaCreditCard className='text-[#0A38C6]' size={20} />
              </div>
              <CardTitle className='text-lg text-gray-900'>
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
      <div className='max-w-7xl mx-auto'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-2xl font-bold text-gray-900'>Billing Details</h2>
          {!isEditing ? (
            <Button
              onClick={handleEdit}
              className='bg-[#0A38C6] hover:bg-blue-500 text-white px-6 py-2 rounded-xl transition-colors duration-200 cursor-pointer'
            >
              Edit
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              className='bg-[#0A38C6] hover:bg-black text-white px-6 py-2 rounded-xl transition-colors duration-200'
            >
              Save
            </Button>
          )}
        </div>

        <Card className='border border-gray-200 shadow-sm'>
          <CardContent className='p-8'>
            {isEditing ? (
              <div className='space-y-6 max-w-2xl'>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900'>
                    Address
                  </label>
                  <Input
                    name='address'
                    value={customerDetails.address}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6]'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900'>
                    Zipcode
                  </label>
                  <Input
                    name='zipcode'
                    value={customerDetails.zipcode}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6]'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900'>
                    City
                  </label>
                  <Input
                    name='city'
                    value={customerDetails.city}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6]'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900'>
                    Country
                  </label>
                  <Input
                    name='country'
                    value={customerDetails.country}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6]'
                  />
                </div>
              </div>
            ) : (
              <div className='space-y-6 max-w-2xl'>
                <div className='space-y-2'>
                  <p className='text-base font-semibold text-gray-900'>
                    Address
                  </p>
                  <p className='text-gray-700'>
                    {customerDetails.address || 'Not provided'}
                  </p>
                </div>
                <div className='space-y-2'>
                  <p className='text-base font-semibold text-gray-900'>
                    Zipcode
                  </p>
                  <p className='text-gray-700'>
                    {customerDetails.zipcode || 'Not provided'}
                  </p>
                </div>
                <div className='space-y-2'>
                  <p className='text-base font-semibold text-gray-900'>City</p>
                  <p className='text-gray-700'>
                    {customerDetails.city || 'Not provided'}
                  </p>
                </div>
                <div className='space-y-2'>
                  <p className='text-base font-semibold text-gray-900'>
                    Country
                  </p>
                  <p className='text-gray-700'>
                    {customerDetails.country || 'Not provided'}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
