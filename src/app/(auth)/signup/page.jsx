// pages/signup.js
'use client';
import React, { useState } from 'react';
import SignUpForm from './components/SignUpForm';
import Loading from '@/components/Loading';

export default function SignUp() {
  const [loading, setLoading] = useState(false);

  if (loading) {
    return <Loading />;
  }

  return (
    <div
      className='
          flex flex-col items-center justify-center
          flex-1 p-6 py-12 
          transition-all duration-700 gap-8
        '
    >
      <SignUpForm setLoading={setLoading} />
    </div>
  );
}
