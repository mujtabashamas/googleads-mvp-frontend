'use client';

import { useState, useEffect } from 'react';
import { updateProfile, checkToken } from '@/lib/api-clients/auth';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const ProfilePage = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    firstname: '',
    lastname: '',
    image: '',
  });

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await checkToken();
      setFormData(response.data);
    } catch (error) {
      console.error('Error fetching payment methods:', error);
    } finally {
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        setFormData((prev) => ({
          ...prev,
          image: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await updateProfile(
        formData.username,
        formData.email,
        formData.password,
        formData.phone,
        formData.firstname,
        formData.lastname,
        formData.image
      );

      if (response?.data) {
        toast.success('Profile updated successfully');
        await fetchUserProfile(); // Refresh profile data
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error(error?.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-white py-8 px-4 sm:px-6 lg:px-8 mt-2  border-gray-200 rounded-2xl'>
      <div className='max-w-4xl mx-auto mt-13 w-270 '>
        <div className='bg-white rounded-2xl shadow-lg p-6 sm:p-8 border-gray-100 border-2'>
          <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8'>
            <h1 className='text-3xl font-bold text-gray-900 mb-4 sm:mb-0'>
              Profile Settings
            </h1>
          </div>

          <form onSubmit={handleSubmit} className='space-y-8'>
            {/* Profile Image Section */}
            <div className='border-b border-gray-200 pb-8'>
              <div className='flex flex-col items-center space-y-4'>
                <div className='relative group'>
                  <img
                    className='h-32 w-32 object-cover rounded-full ring-4 ring-indigo-100 group-hover:ring-indigo-200 transition-all duration-200'
                    src={profileImage || '/default-avatar.png'}
                    alt='Profile'
                  />
                  <label className='absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow-sm cursor-pointer hover:bg-gray-50 transition-colors duration-200'>
                    <span className='sr-only'>Change photo</span>
                    <input
                      type='file'
                      onChange={handleImageChange}
                      className='hidden'
                      accept='image/*'
                    />
                    <svg
                      className='w-6 h-6 text-gray-700'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z'
                      />
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M15 13a3 3 0 11-6 0 3 3 0 016 0z'
                      />
                    </svg>
                  </label>
                </div>
                <p className='text-sm text-gray-500'>
                  Click on the icon to upload a new photo
                </p>
              </div>
            </div>

            {/* Form Fields */}
            <div className='space-y-8'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Username */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-gray-700'>
                    Username
                  </label>
                  <input
                    type='text'
                    name='username'
                    value={formData.username}
                    onChange={handleInputChange}
                    className='block w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all text-black'
                  />
                </div>

                {/* Email */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-black'>
                    Email
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    className='block w-full px-4 py-2.5 rounded-lg border text-black border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                  />
                </div>

                {/* First Name */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-black'>
                    First Name
                  </label>
                  <input
                    type='text'
                    name='firstname'
                    value={formData.firstname}
                    onChange={handleInputChange}
                    className='block w-full px-4 py-2.5 text-black rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                  />
                </div>

                {/* Last Name */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-black'>
                    Last Name
                  </label>
                  <input
                    type='text'
                    name='lastname'
                    value={formData.lastname}
                    onChange={handleInputChange}
                    className='block w-full px-4 py-2.5 text-black rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                  />
                </div>

                {/* Phone */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-black'>
                    Phone
                  </label>
                  <input
                    type='tel'
                    name='phone'
                    value={formData.phone}
                    onChange={handleInputChange}
                    className='block w-full px-4 py-2.5 rounded-lg border text-black border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                  />
                </div>

                {/* Password */}
                <div className='space-y-2'>
                  <label className='block text-sm font-medium text-black'>
                    Password
                  </label>
                  <input
                    type='password'
                    name='password'
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder='Leave blank to keep current password'
                    className='block w-full px-4 py-2.5 rounded-lg border text-black border-gray-300 focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all'
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className='pt-6'>
                <button
                  type='submit'
                  className='w-full sm:w-auto px-8 py-3 hover:bg-blue-600  bg-[#0A38C6] cursor-pointer text-white font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-200'
                >
                  {loading ? (
                    <span className='flex items-center'>
                      <svg
                        className='animate-spin -ml-1 mr-3 h-5 w-5 text-white'
                        xmlns='http://www.w3.org/2000/svg'
                        fill='none'
                        viewBox='0 0 24 24'
                      >
                        <circle
                          className='opacity-25'
                          cx='12'
                          cy='12'
                          r='10'
                          stroke='currentColor'
                          strokeWidth='4'
                        ></circle>
                        <path
                          className='opacity-75'
                          fill='currentColor'
                          d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                        ></path>
                      </svg>
                      Updating...
                    </span>
                  ) : (
                    'Update Profile'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
