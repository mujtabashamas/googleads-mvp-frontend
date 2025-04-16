'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { login } from '@/lib/api-clients/auth';
import GoogleButton from '@/components/ui/GoogleButton';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';
import cookies from 'js-cookie';

export default function LoginForm({ setLoading }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [showVerificationModal, setShowVerificationModal] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = { email, password };
    setLoading(true);

    try {
      const res = await login(email, password);
      console.log('res', res);
      if (res.data) {
        // if (!res.data.data.user.isVerified) {
        //   setShowVerificationModal(true);
        //   return;
        // }

        if (res.data.data.token) {
          // set token by calling fetch /api/set-token also await for it
          const setTokenRes = await fetch('/api/set-token', {
            method: 'POST',
            body: JSON.stringify({ token: res.data.data.token }),
          });

          console.log(res.data.data.token);

          cookies.set('auth_token', res.data.data.token, { expires: 100 });

          toast.success(res.data.message);
          router.push('/dashboard');
          console.log('setTokenRes', setTokenRes);
        } else {
          toast.error(res.data.message);
        }
      }
    } catch (error) {
      if (error.response?.data?.message === 'Invalid credentials') {
        toast.error('Invalid credentials');
      } else {
        toast.error('Login failed');
      }

      console.error('Login failed:', error);
    } finally {
      setEmail('');
      setPassword('');
      setLoading(false);
    }
  };

  return (
    <div className='w-full max-w-md mx-auto bg-white rounded-md shadow-lg p-6 border border-gray-200 mt-8 animate-fadeIn mb-30'>
      <h2 className='text-4xl font-roboto font-bold text-center mb-10 text-blue-600 uppercase'>
        Login
      </h2>

      <form onSubmit={handleLogin}>
        {' '}
        {/* ✅ Fixed function reference */}
        <InputField
          label='Email'
          id='email'
          type='email'
          placeholder='you@example.com'
          value={email}
          onChange={(e) => setEmail(e.target.value)} // ✅ Fixed state update
          required
        />
        <InputField
          label='Password'
          id='password'
          type='password'
          placeholder='••••••••'
          value={password}
          onChange={(e) => setPassword(e.target.value)} // ✅ Fixed state update
          required
        />
        <Button type='submit' className='mt-4'>
          Login
        </Button>
        <div className='mt-4 text-center'>
          <p className='text-gray-600'>
            Don't have an account?{' '}
            <a href='/signup' className='text-blue-600 hover:underline'>
              Sign up
            </a>
          </p>
          <p className='text-gray-600 mt-2'>
            Forgot your password?{' '}
            <a
              href='/forgot-password'
              className='text-blue-600 hover:underline'
            >
              Reset it
            </a>
          </p>
        </div>
      </form>

      {/* Verification Modal */}
      {showVerificationModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg p-8 max-w-md w-full mx-4 relative'>
            <button
              onClick={() => setShowVerificationModal(false)}
              className='absolute top-4 right-4 text-gray-500 hover:text-gray-700'
            >
              <svg
                className='w-6 h-6'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M6 18L18 6M6 6l12 12'
                />
              </svg>
            </button>

            <div className='text-center'>
              <div className='mb-4'>
                <svg
                  className='w-16 h-16 text-purple-500 mx-auto'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    d='M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76'
                  />
                </svg>
              </div>

              <h3 className='text-2xl font-bold text-gray-900 mb-4'>
                Pending Verification
              </h3>

              <div className='space-y-4 text-gray-600'>
                <p>Thank you for registering with GoogleAds</p>
                <p>Your account is currently pending admin verification</p>
                <p className='text-sm text-gray-500 italic'>
                  You will receive an email notification once your account has
                  been verified, after which you can log in to access the
                  dashboard.
                </p>
              </div>

              <button
                onClick={() => setShowVerificationModal(false)}
                className='mt-6 w-full py-3 px-4 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition duration-150 font-semibold'
              >
                Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
