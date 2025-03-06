// components/GoogleButton.js
import React from 'react';

export default function GoogleButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className='
        flex items-center justify-center gap-2
        px-4 py-2 rounded-md
        bg-white border border-gray-300
        hover:bg-gray-100
        transition-all duration-200
        shadow-sm cursor-pointer text-md
      '
    >
      {/* Add a Google icon (you can replace with an <img /> from public folder) */}
      <svg
        className='w-5 h-5'
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 48 48'
      >
        <path
          fill='#EA4335'
          d='M24 9.5c3.94 0 7.47 1.62 9.99 4.24l6.65-6.65C36.3 3.22 30.6 1 24 1 14.91 1 6.65 5.56 2.48 12.24l7.66 5.92C12.5 12.07 17.78 9.5 24 9.5z'
        />
        <path
          fill='#4285F4'
          d='M46.145 24.5c0-1.56-.14-3.06-.41-4.5H24v9h12.6c-.54 2.58-1.88 4.73-3.9 6.19l6.06 4.69C42.1 36.24 46.145 30.87 46.145 24.5z'
        />
        <path
          fill='#FBBC05'
          d='M10.145 19.16l-7.66-5.92C.655 18.09 0 21.91 0 25.5c0 3.64.63 7.17 1.83 10.37l7.6-5.86C14.38 32.93 13 29.86 13 26.5c0-2.35.51-4.57 1.42-6.54l-4.275-3.145z'
        />
        <path
          fill='#34A853'
          d='M24 47c6.42 0 11.82-2.09 15.76-5.69l-6.06-4.69c-2.34 1.58-5.3 2.5-8.7 2.5-6.2 0-11.46-4.2-13.33-9.9l-7.6 5.86C6.63 43.43 14.07 47 24 47z'
        />
        <path fill='none' d='M0 0h48v48H0z' />
      </svg>
      <span className='font-medium text-gray-700'>Sign in with Google</span>
    </button>
  );
}
