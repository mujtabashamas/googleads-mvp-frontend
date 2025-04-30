// components/EmailVerificationForm.js
'use client';
import React, { useState } from 'react';
import InputField from '@/components/ui/InputField';
import { Button } from '@/components/ui/Button';

export default function EmailVerificationForm() {
  const [verificationCode, setVerificationCode] = useState('');

  const handleVerify = (e) => {
    e.preventDefault();
    // Here, you might call an API endpoint to verify the code
    alert(`Verifying code: ${verificationCode}`);
  };

  const handleResendCode = () => {
    // Here, you might call an API endpoint to resend the code
    alert('Resending verification code to your email...');
  };

  return (
    <div
      className='
          flex flex-col items-center justify-center
          flex-1 p-6 py-12
        '
    >
      <div
        className='
      w-full max-w-md mx-auto bg-white rounded-md shadow-lg p-6
      border border-gray-200 mt-8 animate-fadeIn mb-30
    '
      >
        <h2 className='text-4xl font-bold text-center mb-4 text-blue-600 uppercase'>
          Verify Your Email
        </h2>
        <p className='text-center mb-6 text-gray-500'>
          {/* We sent a verification code to your email. Enter it below to verify. */}
          We sent a verification code to your email. Enter below to verify.
        </p>

        <form onSubmit={handleVerify}>
          <InputField
            label='Verification Code'
            id='verificationCode'
            type='text'
            placeholder='Enter your code'
            value={verificationCode}
            onChange={setVerificationCode}
            required
          />

          <Button text='Verify' type='submit'>
            Verify
          </Button>
        </form>

        <div className='text-center mt-4'>
          <button
            onClick={handleResendCode}
            className='text-blue-600 hover:text-blue-800 font-semibold underline text-sm justify-center items-center  '
          >
            Resend Code
          </button>
        </div>
      </div>
    </div>
  );
}
