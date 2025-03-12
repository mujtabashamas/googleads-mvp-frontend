'use client';
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaEdit,
  FaBuilding,
  FaFileAlt,
  FaTimes,
} from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
// import { updateUserProfile, updateUserPassword } from '@/lib/api-clients/auth';
import { changePassword, updateProfile } from '@/lib/api-clients/auth';
import toast from 'react-hot-toast';
import Loading from '@/components/Loading';

export default function UserProfile() {
  const { user, setUser } = useAuth();
  // const user = {
  //   username: 'developer',
  //   firstName: 'developer',
  //   lastName: 'developer',
  //   email: 'user@example.com',
  //   phone: '1234567890',
  //   image:
  //     'https://example.com/avatar.png',
  // };
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formData, setFormData] = useState({
    username: user?.username || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    image: user?.image || '',
  });

  // Update formData when user data changes
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        image: user.image || '',
      });
    }
  }, [user]);

  const handleEdit = async () => {
    if (isEditing) {
      setIsLoading(true);
      try {
        const response = await updateProfile(formData);
        setUser({ ...user, ...formData });
        toast.success("User's profile updated successfully");
        setIsEditing(false);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to update user's profile"
        );
      } finally {
        setIsLoading(false);
      }
    } else {
      // Reset form data to current user data when entering edit mode
      setFormData({
        username: user?.username || '',
        firstName: user?.firstName || '',
        lastNamsuccessfullyUpdatede: user?.lastName || '',
        email: user?.email || '',
        phone: user?.phone || '',
        image: user?.image || '',
      });
      setIsEditing(true);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsPasswordLoading(true);
    try {
      await changePassword(currentPassword, newPassword, confirmPassword);
      toast.success('Password updated successfully');
      // Reset password fields
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update user's password"
      );
    } finally {
      setIsPasswordLoading(false);
    }
  };

  const handleCancel = () => {
    // Reset form data to current user data
    setFormData({
      username: user?.username || '',
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      image: user?.image || '',
    });
    setIsEditing(false);
  };

  return (
    <div className='p-6 bg-white shadow-lg rounded-lg flex-1 min-h-[80vh] overflow-auto'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-3xl font-bold text-gray-800'>User Profile</h2>
        <div className='flex gap-2'>
          {isEditing ? (
            <>
              <button
                text='Cancel'
                onClick={handleCancel}
                className='flex items-center gap-2 px-4 py-3 text- rounded-md transition-colors bg-gray-500 text-gray-600 hover:bg-gray-500 cursor-pointer'
              >
                <FaTimes className='text-sm' />
                Cancel
              </button>
              <button
                onClick={handleEdit}
                disabled={isLoading}
                className='flex items-center gap-2 px-4 py-3 rounded-md transition-colors bg-blue-500 text-white hover:bg-blue-700 cursor-pointer'
              >
                {isLoading ? (
                  <Loading size='sm' />
                ) : (
                  <>
                    <FaEdit className='text-sm' />
                    Save Changes
                  </>
                )}
              </button>
            </>
          ) : (
            <Button
              onClick={() => setIsEditing(true)}
              className='flex items-center gap-2 px-4 py-2 rounded-md transition-colors bg-blue-500 text-white hover:bg-blue-700'
            >
              <FaEdit className='text-sm' />
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      {/* Personal Information Section */}
      <div className='bg-blue-50 p-6 rounded-lg mb-6'>
        <div className='flex items-start gap-6'>
          <div className='relative'>
            <img
              src={
                user?.image
                  ? user.image
                  : 'https://example.com/avatar.png'
              }
              alt='Profile'
              className='w-24 h-24 rounded-full'
            />
          </div>
          <div className='flex-1'>
            <h3 className='text-xl font-semibold text-blue-900 mb-2'>
              Personal Details
            </h3>
            {isEditing ? (
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <input
                  type='text'
                  name='username'
                  value={formData.username}
                  onChange={handleInputChange}
                  className='px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
                  placeholder='Enter username'
                />
                <input
                  type='text'
                  name='firstName'
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className='px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
                  placeholder='Enter firstName'
                />
                <input
                  type='text'
                  name='lastName'
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className='px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
                  placeholder='Enter lastName'
                />
              </div>
            ) : (
              <div>
                <p className='text-blue-900 text-lg font-bold'>
                  {user?.username}
                </p>
                <p className='text-blue-700 text-lg font-medium'>
                  {user?.firstName} {user?.lastName}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-8'>
        <div className='bg-gray-50 p-6 rounded-lg'>
          <div className='flex items-center gap-3 mb-4'>
            <FaPhone className='text-blue-500 text-xl' />
            <h3 className='text-lg font-semibold text-gray-800'>
              Phone Number
            </h3>
          </div>
          {isEditing ? (
            <input
              type='tel'
              name='phone'
              value={formData.phone}
              onChange={handleInputChange}
              className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
              placeholder='Enter Phone'
            />
          ) : (
            <p className='text-gray-700 font-medium'>
              {user?.phone || 'Not Set'}
            </p>
          )}
        </div>

        <div className='bg-gray-50 p-6 rounded-lg'>
          <div className='flex items-center gap-3 mb-4'>
            <FaEnvelope className='text-blue-500 text-xl' />
            <h3 className='text-lg font-semibold text-gray-800'>
              Email Address
            </h3>
          </div>
          {isEditing ? (
            <input
              type='email'
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
              placeholder='Enter email'
            />
          ) : (
            <p className='text-gray-700 font-medium'>{user?.email}</p>
          )}
        </div>
      </div>

      {/* Company Information */}
      {/* <div className='mt-8'>
        <div className='flex justify-between items-center mb-4'>
          <h3 className='text-xl font-semibold text-gray-800'>
            Company Details
          </h3>
        </div>
        {isEditing ? (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-6 rounded-lg'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Company Name
              </label>
              <input
                type='text'
                name='companyName'
                value={formData.companyName}
                onChange={handleInputChange}
                className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-600 focus:outline-none focus:border-blue-600'
                placeholder='Enter Company Name'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Tax Number
              </label>
              <input
                type='text'
                name='taxNumber'
                value={formData.taxNumber}
                onChange={handleInputChange}
                className='w-full px-3 py-2 border border-gray-300 rounded-md'
                placeholder='Enter Tax Number'
              />
            </div>
            <div className='md:col-span-2'>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Company Address
              </label>
              <textarea
                name='address'
                value={formData.address}
                onChange={handleInputChange}
                className='w-full px-3 py-2 border border-gray-300 rounded-md min-h-[100px] resize-y'
                placeholder='Enter company address'
              />
            </div>
          </div>
        ) : (
          <div className='bg-gray-50 p-6 rounded-lg'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <p className='text-sm text-gray-500'>Company Name</p>
                <p className='font-medium'>
                  {formData.companyName || 'Not Set'}
                </p>
              </div>
              <div>
                <p className='text-sm text-gray-500'>Tax Number</p>
                <p className='font-medium'>{formData.taxNumber || 'Not Set'}</p>
              </div>
              <div className='md:col-span-2'>
                <p className='text-sm text-gray-500'>Company Address</p>
                <p className='font-medium whitespace-pre-wrap'>
                  {formData.address || 'Not Set'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div> */}

      {/* Password Section */}
      <div className='mt-8 border-t border-gray-200 pt-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>
          Change Password
        </h3>
        <form
          onSubmit={handlePasswordUpdate}
          className='bg-gray-50 p-6 rounded-lg'
        >
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Current Password
              </label>
              <input
                type='password'
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:border-blue-600'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                New Password
              </label>
              <input
                type='password'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:border-blue-600'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-1'>
                Confirm Password
              </label>
              <input
                type='password'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md text-gray-700 focus:outline-none focus:border-blue-600'
              />
            </div>
          </div>
          <div className='mt-4'>
            <Button
              type='submit'
              disabled={isPasswordLoading}
              className='w-full bg-blue-500 text-white hover:bg-blue-700 py-2 rounded-md'
            >
              {isPasswordLoading ? (
                <Loading size='sm' />
              ) : (
                <p>Update Password</p>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
