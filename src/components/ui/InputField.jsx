// components/InputField.js
import React from 'react';

export default function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  required = false,
}) {
  return (
    <div className='mb-4'>
      <label htmlFor={id} className='block mb-1 font-medium text-gray-700'>
        {label}
      </label>
      <input
        type={type}
        id={id}
        className='
          w-full px-3 py-2 border border-gray-300
          rounded-md focus:outline-none focus:ring-2
          focus:ring-blue-500 placeholder-gray-400
          transition-all duration-200
        '
        placeholder={`Enter your ${label.toLowerCase()}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  );
}
