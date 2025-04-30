'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card2';
import {
  getCustomerDetails,
  updateCustomerDetails,
} from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';
import { Button } from '@/components/ui/Button';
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
      <div className='max-w-7xl mx-auto mb-4 flex justify-between items-center'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>Billing Overview</h1>
          <p className='text-gray-500 mt-1 text-sm'>
            Manage your billing information and view payment history
          </p>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6'>
        {/* Current Payment Card */}
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-lg transition-all duration-300 overflow-hidden'>
          <div className='absolute top-0 right-0 w-24 h-24 transform translate-x-10 translate-y-[-40%] bg-blue-50 rounded-full opacity-20' />
          <CardHeader className='pb-1 relative'>
            <div className='flex items-center space-x-2'>
              <div className='w-9 h-9 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center shadow-sm'>
                <FaWallet className='text-[#0A38C6]' size={18} />
              </div>
              <CardTitle className='text-base font-semibold text-gray-900'>
                Current Plan
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className='relative pt-2'>
            {user?.package ? (
              <div className='space-y-2'>
                <p className='text-2xl font-bold text-gray-900 tracking-tight'>
                  {user?.package?.name || 'N/A'}
                </p>
                <div className='flex items-center'>
                  <span className='text-lg font-semibold text-[#0A38C6]'>$</span>
                  <span className='text-lg font-semibold text-gray-700 ml-1'>
                    {user?.package?.price || 'N/A'}
                  </span>
                  <span className='text-xs text-gray-500 ml-2'>/month</span>
                </div>
              </div>
            ) : (
              <div className='space-y-1'>
                <p className='text-2xl font-bold text-gray-900'>
                  No plan
                </p>
                <p className='text-xs text-gray-500'>
                  Select a plan to get started
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Payment Card */}
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-1'>
            <div className='flex items-center space-x-2'>
              <div className='w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaCalendarAlt className='text-[#0A38C6]' size={16} />
              </div>
              <CardTitle className='text-base text-gray-900'>
                Next Payment
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-xl font-bold text-gray-900'>
              {customerDetails?.nextPaymentDate ?
                <>
                  {formatDate(customerDetails.nextPaymentDate)}
                  <span className='block text-xs text-gray-500 mt-1'>Due Date</span>
                </>
                : 'N/A'}
            </p>
          </CardContent>
        </Card>

        {/* Last Invoice Card */}
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-1'>
            <div className='flex items-center space-x-2'>
              <div className='w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaFileInvoice className='text-[#0A38C6]' size={16} />
              </div>
              <CardTitle className='text-base text-gray-900'>
                Last Invoice
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-xl font-bold text-gray-900'>
              ${customerDetails.lastInvoice?.amountPaid / 100 || 0}
            </p>
            <span className='text-xs text-gray-500 mt-1 block'>
              {customerDetails.lastInvoice?.createdAt
                ? formatDate(customerDetails.lastInvoice.createdAt)
                : 'N/A'}
            </span>
          </CardContent>
        </Card>

        {/* Current Payment Method Card */}
        <Card className='bg-white border border-gray-200 shadow-sm hover:border-[#0A38C6] hover:shadow-md transition-all duration-200'>
          <CardHeader className='pb-1'>
            <div className='flex items-center space-x-2'>
              <div className='w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center'>
                <FaCreditCard className='text-[#0A38C6]' size={16} />
              </div>
              <CardTitle className='text-base text-gray-900'>
                Payment Method
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className='text-xl font-bold text-gray-900'>{customerDetails?.currentPaymentMethod?.brand}</p>
            <span className='text-xs text-gray-500 mt-1 block'>{customerDetails?.currentPaymentMethod?.last4}</span>
          </CardContent>
        </Card>
      </div>

      {/* Billing Details Section */}
      <div className='max-w-7xl mx-auto'>
        <div className='max-w-7xl mx-auto flex justify-between items-center mb-4'>
          <h2 className='text-xl font-bold text-gray-900'>Billing Details</h2>
          {!isEditing && (
            <div className='flex justify-end'>
              <Button
                onClick={handleEdit}
                className='bg-[#0A38C6] hover:bg-blue-500 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 cursor-pointer shadow-none'
                style={{ boxShadow: 'none' }}
              >
                Edit
              </Button>
            </div>
          )}
        </div>

        <Card className='border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200'>
          <CardContent className='p-6'>
            {isEditing ? (
              <div className='space-y-4 max-w-xl'>
                <div className='space-y-1'>
                  <label className='text-sm font-semibold text-gray-900 cursor-pointer' htmlFor='address'>
                    Address
                  </label>
                  <Input
                    id='address'
                    name='address'
                    value={formData.address}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text text-sm h-9'
                    placeholder='Enter your address'
                    autoComplete='street-address'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm font-semibold text-gray-900 cursor-pointer' htmlFor='zipcode'>
                    Zipcode
                  </label>
                  <Input
                    id='zipcode'
                    name='zipcode'
                    value={formData.zipcode}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text text-sm h-9'
                    placeholder='Enter your zipcode'
                    autoComplete='postal-code'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm font-semibold text-gray-900 cursor-pointer' htmlFor='city'>
                    City
                  </label>
                  <Input
                    id='city'
                    name='city'
                    value={formData.city}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text text-sm h-9'
                    placeholder='Enter your city'
                    autoComplete='address-level2'
                  />
                </div>
                <div className='space-y-1'>
                  <label className='text-sm font-semibold text-gray-900 cursor-pointer' htmlFor='country'>
                    Country
                  </label>
                  <Input
                    id='country'
                    name='country'
                    value={formData.country}
                    onChange={handleInputChange}
                    className='bg-white border-gray-300 text-gray-900 focus:border-[#0A38C6] focus:ring-[#0A38C6] cursor-text text-sm h-9'
                    placeholder='Enter your country'
                    autoComplete='country-name'
                  />
                </div>
                <div className='flex items-center space-x-3 pt-2'>
                  <Button
                    onClick={handleSave}
                    className='bg-[#0A38C6] hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium min-w-[110px] h-9 transition-colors duration-200 cursor-pointer shadow-none'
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
                    className='bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-1.5 rounded-lg text-sm font-medium min-w-[90px] h-9 transition-colors duration-200 cursor-pointer shadow-none'
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className='space-y-4 max-w-xl'>
                <div className='space-y-1 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-sm font-semibold text-gray-900'>
                    Address
                  </p>
                  <p className='text-gray-700 text-sm'>
                    {formData.address || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-1 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-sm font-semibold text-gray-900'>
                    Zipcode
                  </p>
                  <p className='text-gray-700 text-sm'>
                    {formData.zipcode || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-1 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-sm font-semibold text-gray-900'>
                    City
                  </p>
                  <p className='text-gray-700 text-sm'>
                    {formData.city || 'Not Set'}
                  </p>
                </div>
                <div className='space-y-1 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200'>
                  <p className='text-sm font-semibold text-gray-900'>
                    Country
                  </p>
                  <p className='text-gray-700 text-sm'>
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
