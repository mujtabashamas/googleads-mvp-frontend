'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { resetPassword } from '@/lib/api-clients/auth';
import Loading from '@/components/Loading';
import toast from 'react-hot-toast';
import InputField from '@/components/ui/InputField';
import { Button } from '@/components/ui/Button';
import { Input } from 'postcss';

export default function ResetPasswordPage() {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    setLoading(true);

    try {
      const res = await resetPassword(code, password, confirmPassword);
      console.log('Password reseted');
      toast.success(res.message);
      router.push('/login');
    } catch (error) {
      console.error('Reset password failed:', error);
    } finally {
      setCode('');
      setPassword('');
      setConfirmPassword('');
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='flex max-h-screen flex-col items-center justify-center p-6 py-12 w-full'>
      <div className='w-full max-w-lg bg-white rounded-md shadow-lg p-6 border border-gray-200'>
        <h1 className='text-4xl font-bold text-center mb-6 text-blue-600 uppercase'>
          Reset Password
        </h1>
        <p className='text-center text-gray-600 mb-4'>
          Enter and confirm your new password below.
        </p>

        <form onSubmit={handleResetPassword}>
          <InputField
            label='Code'
            id='code'
            type='text'
            placeholder='Enter your code'
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />

          <InputField
            label='New Password'
            id='password'
            type='password'
            placeholder='••••••••'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <InputField
            label='Confirm Password'
            id='confirmPassword'
            type='password'
            placeholder='••••••••'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <Button type='submit'>Change Password</Button>
        </form>
        <div className='text-center mt-6'>
          <p className='text-sm md:text-md text-gray-700'>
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
