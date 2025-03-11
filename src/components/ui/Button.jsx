// components/ui/Button.js
'use client';
import React from 'react';

export default function Button({
  text = 'Button',
  type = 'button',
  onClick = () => {},
  className = '',
  children,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        text-lg w-full bg-blue-500 text-white font-bold py-2 px-4
        rounded-md hover:bg-blue-700
        transition-all duration-200
        mb-4 cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
}
