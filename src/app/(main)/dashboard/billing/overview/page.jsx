'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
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
import toast from 'react-hot-toast';

export default function BillingOverviewPage() {
  const { user, refreshUser } = useAuth();
  const [customerDetails, setCustomerDetails] = useState(null);
  const [formData, setFormData] = useState({
    address: '',
    zipcode: '',
    city: '',
    country: '',
  });
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const fetchCustomerDetails = async () => {
    try {
      setLoading(true);
      const response = await getCustomerDetails();
      if (response.data) {
        setCustomerDetails(response.data);
        setFormData({
          address: response.data.user.address,
          zipcode: response.data.user.zipcode,
          city: response.data.user.city,
          country: response.data.user.country,
        });
      }

    } catch (error) {
      console.error('Error fetching customer details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerDetails();
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const response = await updateCustomerDetails(formData);
      if (!response?.data) {
        toast.error(response?.message);
        return
      }

      await fetchCustomerDetails();
      await refreshUser();
      setIsEditing(false);
      toast.success(response?.message);
      setLoading(false);
    } catch (error) {
      console.error('Error updating customer details:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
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
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-lg transition-all duration-300 overflow-hidden'>
          <div className='absolute top-0 right-0 w-32 h-32 transform translate-x-16 translate-y-[-50%] bg-blue-50 rounded-full opacity-20' />
          <CardHeader className='pb-2 relative'>
            <div className='flex items-center space-x-3'>
              <div className='w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm'>
                <FaWallet className='text-[#0A38C6]' size={24} />
              </div>
              <CardTitle className='text-xl font-semibold text-gray-900'>
                Current Plan
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className='relative pt-4'>
            {user?.package ? (
              <div className='space-y-3'>
                <p className='text-4xl font-bold text-gray-900 tracking-tight'>
                  {user?.package?.name || 'N/A'}
                </p>
                <div className='flex items-center'>
                  <span className='text-2xl font-semibold text-[#0A38C6]'>$</span>
                  <span className='text-2xl font-semibold text-gray-700 ml-1'>
                    {user?.package?.price || 'N/A'}
                  </span>
                  <span className='text-sm text-gray-500 ml-2'>/month</span>
                </div>
              </div>
            ) : (
              <div className='space-y-2'>
                <p className='text-4xl font-bold text-gray-900'>
                  No plan
                </p>
                <p className='text-sm text-gray-500'>
                  Select a plan to get started
                </p>
              </div>
            )}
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
              {customerDetails?.nextPaymentDate ?
                <>
                  formatDate(customerDetails.nextPaymentDate)
                  <p className='text-sm text-gray-500 mt-1'>Due Date</p>
                </>
                : 'N/A'}
            </p>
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
              ${customerDetails.lastInvoice?.amountPaid / 100 || 0}
            </p>
            <p className='text-sm text-gray-500 mt-1'>
              {customerDetails.lastInvoice?.createdAt
                ? formatDate(customerDetails.lastInvoice.createdAt)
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
            <p className='text-3xl font-bold text-gray-900'>{customerDetails?.currentPaymentMethod?.brand}</p>
            <p className='text-sm text-gray-500 mt-1'>{customerDetails?.currentPaymentMethod?.last4}</p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Details Section */}
      <div className='max-w-7xl mx-auto'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-2xl font-bold text-gray-900'>Billing Details</h2>
          {!isEditing && (
            <Button
              onClick={handleEdit}
              className='bg-[#0A38C6] hover:bg-blue-500 text-white px-6 py-2 rounded-xl transition-colors duration-200 cursor-pointer'
            >
              Edit
            </Button>
          )}
        </div>

        <Card className='border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200'>
          <CardContent className='p-8'>
            {isEditing ? (
              <div className='space-y-6 max-w-2xl'>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900 cursor-pointer' htmlFor='address'>
                    Address
                  </label>
                  <Input
                    id='address'
                    name='address'
                    value={formData.address}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text'
                    placeholder='Enter your address'
                    autoComplete='street-address'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900 cursor-pointer' htmlFor='zipcode'>
                    Zipcode
                  </label>
                  <Input
                    id='zipcode'
                    name='zipcode'
                    value={formData.zipcode}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text'
                    placeholder='Enter your zipcode'
                    autoComplete='postal-code'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900 cursor-pointer' htmlFor='city'>
                    City
                  </label>
                  <Input
                    id='city'
                    name='city'
                    value={formData.city}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text'
                    placeholder='Enter your city'
                    autoComplete='address-level2'
                  />
                </div>
                <div className='space-y-2'>
                  <label className='text-base font-semibold text-gray-900 cursor-pointer' htmlFor='country'>
                    Country
                  </label>
                  <Input
                    id='country'
                    name='country'
                    value={formData.country}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text'
                    placeholder='Enter your country'
                    autoComplete='country-name'
                  />
                </div>
                <div className='flex items-center space-x-4 pt-4'>
                  <Button
                    onClick={handleSave}
                    className='bg-[#0A38C6] hover:bg-blue-700 text-white px-6 py-2 rounded-xl transition-colors duration-200 cursor-pointer'
                  >
                    Save Changes
                  </Button>
                  <Button
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        address: customerDetails?.user?.address || '',
                        zipcode: customerDetails?.user?.zipcode || '',
                        city: customerDetails?.user?.city || '',
                        country: customerDetails?.user?.country || '',
                      });
                    }}
                    className='bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-xl transition-colors duration-200 cursor-pointer'
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className='space-y-6 max-w-2xl'>
                <div className='space-y-2 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-base font-semibold text-gray-900'>
                    Address
                  </p>
                  <p className='text-gray-700'>
                    {formData.address || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-2 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-base font-semibold text-gray-900'>
                    Zipcode
                  </p>
                  <p className='text-gray-700'>
                    {formData.zipcode || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-2 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-base font-semibold text-gray-900'>
                    City
                  </p>
                  <p className='text-gray-700'>
                    {formData.city || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-2 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-base font-semibold text-gray-900'>
                    Country
                  </p>
                  <p className='text-gray-700'>
                    {formData.country || 'Not Set'}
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
