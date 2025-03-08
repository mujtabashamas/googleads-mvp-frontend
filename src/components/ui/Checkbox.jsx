import React from 'react';
import Link from 'next/link';

const Checkbox = ({
  id,
  name,
  label,
  linkText,
  linkHref,
  additionalText,
  additionalLinkText,
  additionalLinkHref,
  checked,
  onChange,
  required = false,
  className = '',
}) => {
  return (
    <div className={`mb-4 flex items-start gap-2 ${className}`}>
      <input
        type='checkbox'
        id={id}
        name={name}
        className='mt-1 accent-blue-500' // Purple checkbox accent
        checked={checked}
        onChange={onChange}
        required={required}
      />
      <div className='text-sm text-gray-700'>
        {label}{' '}
        {linkText && linkHref && (
          <Link href={linkHref} className='underline text-blue-500'>
            {linkText}
          </Link>
        )}
        {additionalText && (
          <>
            {' '}
            {additionalText}{' '}
            {additionalLinkText && additionalLinkHref && (
              <Link
                href={additionalLinkHref}
                className='underline text-purple-500'
              >
                {additionalLinkText}
              </Link>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Checkbox;
