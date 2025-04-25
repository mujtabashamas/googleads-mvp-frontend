'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaSubscript, FaFileInvoiceDollar, FaNewspaper } from 'react-icons/fa';

const navigation = [
  {
    name: 'Analytics',
    href: '/admin',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='w-5 h-5'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z'
        />
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z'
        />
      </svg>
    ),
  },
  {
    name: 'Users',
    href: '/admin/users',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='w-5 h-5'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z'
        />
      </svg>
    ),
  },
  {
    name: 'Billing',
    href: '/admin/billing',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='w-5 h-5'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z'
        />
      </svg>
    ),
    children: [
      {
        name: 'Subscriptions',
        href: '/admin/billing/subscriptions',
        icon: <FaSubscript />,
      },
      {
        name: 'Invoices',
        href: '/admin/billing/invoices',
        icon: <FaFileInvoiceDollar />,
      },
    ],
  },
  {
    name: 'Newsletter',
    href: '/admin/newsletter',
    icon: <FaNewspaper />,
  },
  {
    name: 'Support',
    href: '/admin/support',
    icon: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        fill='none'
        viewBox='0 0 24 24'
        strokeWidth={1.5}
        stroke='currentColor'
        className='w-5 h-5'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
        />
      </svg>
    ),
  },
];

export function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className='fixed inset-0 z-30 bg-black bg-opacity-50 sm:hidden'
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } sm:translate-x-0 sm:relative`}
      >
        <div className='p-6 border-b'>
          <h2 className='text-2xl font-bold text-center text-blue-500'>
            Admin Panel
          </h2>
        </div>

        <nav className='flex-1 p-4'>
          <ul className='space-y-1'>
            {navigation.map((item) => (
              <li key={item.name}>
                {!item.children ? (
                  <Link
                    href={item.href}
                    onClick={() => setIsSidebarOpen(false)} // Close sidebar on link click
                    className={`flex items-center px-4 py-2 rounded-lg text-gray-600 ${
                      pathname === item.href
                        ? 'bg-gray-100'
                        : 'hover:bg-gray-200'
                    }`}
                  >
                    <span className='mr-3'>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ) : (
                  <>
                    <div className='flex items-center px-4 py-2 text-gray-600 '>
                      <span className='mr-3 text-gray-600 '>{item.icon}</span>
                      {item.name}
                    </div>
                    <ul className='ml-8 space-y-1 border-l'>
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <Link
                            href={child.href}
                            onClick={() => setIsSidebarOpen(false)} // Close sidebar on link click
                            className={`flex items-center px-4 py-2 rounded-lg text-gray-600 ${
                              pathname === child.href
                                ? 'bg-gray-100'
                                : 'hover:bg-gray-200'
                            }`}
                          >
                            <span className='mr-3'>{child.icon}</span>
                            <span>{child.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className='p-4 border-t'>
          <div className='flex items-center space-x-2 text-sm'>
            <div className='w-2 h-2 rounded-full bg-gray-500'></div>
            <span className='text-gray-500'>Admin Console v1.0</span>
          </div>
        </div>
      </div>
    </>
  );
}
