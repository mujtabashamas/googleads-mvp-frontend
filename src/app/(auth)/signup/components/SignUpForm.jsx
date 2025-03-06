// components/SignUpForm.js
'use client';
import React, { useState } from 'react';
import GoogleButton from '@/components/ui/GoogleButton';
import InputField from '@/components/ui/InputField';
import Button from '@/components/ui/Button';
export default function SignUpForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleGoogleSignUp = () => {
    alert('Handle Google Sign-Up logic here.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Basic example: Just show an alert, but you'd usually call an API here
    alert(`Signing up:\nName: ${name}\nEmail: ${email}\nPassword: [hidden]`);
  };

  return (
    <div
      className='
        w-full max-w-md mx-auto bg-white rounded-md
        shadow-lg p-6
        border border-gray-200
        mt-8
        animate-fadeIn
      '
    >
      <h2 className='text-4xl font-bold text-center mb-6 text-blue-600'>
        Create an Account
      </h2>

      <form onSubmit={handleSubmit}>
        <InputField
          label='Name'
          id='name'
          type='text'
          value={name}
          onChange={setName}
          required
        />

        <InputField
          label='Email'
          id='email'
          type='email'
          value={email}
          onChange={setEmail}
          required
        />

        <InputField
          label='Password'
          id='password'
          type='password'
          value={password}
          onChange={setPassword}
          required
        />

        <InputField
          label='Confirm Password'
          id='confirmPassword'
          type='password'
          value={confirmPassword}
          onChange={setConfirmPassword}
          required
        />

        <Button type='submit' text='Sign Up' />
      </form>

      <div className='text-center mb-4 text-gray-500'>or</div>

      <div className='flex items-center justify-center text-md cursor-pointer'>
        <GoogleButton onClick={handleGoogleSignUp} />
      </div>
    </div>
  );
}
