'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import InputField from '@/components/ui/InputField';
import { Button } from '@/components/ui/Button';
import { resetCode } from '@/lib/api-clients/auth';
import Loading from '@/components/Loading';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await resetCode(email);
      console.log('Password reset requested for:', email);
      toast.success(res.data.message);
      router.push('/reset-password');
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setEmail('');
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='flex max-h-screen flex-col items-center justify-center p-6 py-12 w-full  '>
      <div className='w-full max-w-md bg-white rounded-md shadow-lg p-6 border border-gray-200 mb-20'>
        <h1 className='text-4xl font-bold text-center mb-6 text-blue-600 uppercase'>
          Forgot Password
        </h1>
        <p className='text-center text-gray-600 mb-4'>
          Enter your email address and we’ll send you a link to reset your
          password.
        </p>

        <form onSubmit={handleForgotPassword}>
          <InputField
            label='Email'
            id='email'
            type='email'
            placeholder='you@example.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button type='submit'>Reset Password</Button>
        </form>

        <div className='text-center mt-5'>
          <p className='text-sm md:text-ms text-gray-700'>
            Remember your password?{' '}
            <Link
              href='/login'
              className='text-blue-500 hover:text-blue-700 underline'
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
