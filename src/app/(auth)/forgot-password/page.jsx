'use client';
import React, { useState } from 'react';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate your reset logic or API call here
    alert(`Password reset link will be sent to: ${email}`);
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4'>
      <div className='w-full max-w-md bg-white rounded-md shadow-lg p-6 border border-gray-200'>
        <h1 className='text-4xl font-bold text-center mb-6 text-blue-600 uppercase'>
          Forgot Password
        </h1>
        <p className='text-center text-gray-600 mb-4'>
          Enter your email address and we’ll send you a link to reset your
          password.
        </p>

        <form onSubmit={handleSubmit}>
          <InputField
            label='Email'
            id='email'
            type='email'
            placeholder='you@example.com'
            value={email}
            onChange={setEmail}
            required
          />

          <Button text='Reset Password' type='submit' />
        </form>
      </div>
    </div>
  );
}
