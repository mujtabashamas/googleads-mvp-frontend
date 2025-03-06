// pages/login.js
import React from 'react';
import LoginForm from './components/LoginForm';

export default function Login() {
  return (
    <div className='flex flex-col items-center justify-center gap-8 flex-1 py-12 bg-blue-50 transition-all duration-700'>
      <LoginForm />
      <div className='space-y-2'>
        <div>
          <p className='text-gray-600'>
            Don't have an account?{' '}
            <a href='/signup' className='text-blue-600 hover:underline'>
              Sign up
            </a>
          </p>
        </div>
        <div>
          <p className='text-gray-600'>
            Forgot your password?{' '}
            <a
              href='/forgot-password'
              className='text-blue-600 hover:underline'
            >
              Reset it
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
