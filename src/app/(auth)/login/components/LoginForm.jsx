// components/LoginForm.js
'use client';
import React, { useState } from 'react';
import GoogleButton from '@/components/ui/GoogleButton';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleSignIn = () => {
    alert('Handle Google Sign-In');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with Email: ${email} and Password: ${password}`);
  };

  return (
    <div
      className='
      w-full max-w-md mx-auto bg-white rounded-md shadow-lg p-6
      border border-gray-200 mt-8 animate-fadeIn
    '
    >
      <h2 className='text-4xl font-roboto font-bold text-center mb-10 text-blue-600 uppercase'>
        Login
      </h2>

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

        <InputField
          label='Password'
          id='password'
          type='password'
          placeholder='••••••••'
          value={password}
          onChange={setPassword}
          required
        />

        <Button type='submit' text='Login' className='mt-4' />
      </form>

      <div className='text-center mb-4 text-gray-500'>or</div>

      <div className='flex items-center justify-center'>
        <GoogleButton onClick={handleGoogleSignIn} />
      </div>
    </div>
  );
}
