// pages/login.js
'use client';
import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import Loading from '@/components/Loading';

export default function Login() {
  const [loading, setLoading] = useState(false);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className='flex flex-col items-center justify-center gap-8 flex-1 p-6 py-12 transition-all duration-700'>
      <LoginForm setLoading={setLoading} />
    </div>
  );
}
