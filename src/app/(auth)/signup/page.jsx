// pages/signup.js
import React from 'react';
import SignUpForm from './components/SignUpForm';

export default function SignUp() {
  return (
    <div
      className='
          flex flex-col items-center justify-center
          flex-1 py-12 bg-blue-50
          transition-all duration-700 gap-8
        '
    >
      <SignUpForm />
      <div>
        <p className='text-gray-600'>
          Already have an account?{' '}
          <a href='/login' className='text-blue-600 hover:underline'>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
