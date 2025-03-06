'use client';
import React, { useState } from 'react';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic example: Validate passwords match, then handle password reset logic
    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    alert(`Password changed successfully! New Password: ${password}`);
    // Normally, you'd integrate API logic here to finalize the reset.
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4'>
      <div className='w-full max-w-lg bg-white rounded-md shadow-lg p-6 border border-gray-200'>
        <h1 className='text-4xl font-bold text-center mb-6 text-blue-600 uppercase'>
          Reset Password
        </h1>
        <p className='text-center text-gray-600 mb-4'>
          Enter and confirm your new password below.
        </p>

        <form onSubmit={handleSubmit}>
          <InputField
            label='New Password'
            id='password'
            type='password'
            placeholder='••••••••'
            value={password}
            onChange={setPassword}
            required
          />

          <InputField
            label='Confirm Password'
            id='confirmPassword'
            type='password'
            placeholder='••••••••'
            value={confirmPassword}
            onChange={setConfirmPassword}
            required
          />

          <Button text='Change Password' type='submit' />
        </form>
      </div>
    </div>
  );
}
