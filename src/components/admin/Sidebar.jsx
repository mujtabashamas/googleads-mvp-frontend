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
  // {
  //   name: 'Support',
  //   href: '/admin/support',
  //   icon: (
  //     <svg
  //       xmlns='http://www.w3.org/2000/svg'
  //       fill='none'
  //       viewBox='0 0 24 24'
  //       strokeWidth={1.5}
  //       stroke='currentColor'
  //       className='w-5 h-5'
  //     >
  //       <path
  //         strokeLinecap='round'
  //         strokeLinejoin='round'
  //         d='M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z'
  //       />
  //     </svg>
  //   ),
  // },
];

export function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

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
        className={`fixed inset-y-0 left-0 z-40 w-64 h-screen bg-white border-r shadow-xl flex flex-col transform transition-transform duration-200 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } sm:translate-x-0 sm:relative rounded-r-3xl'`}
      >
        <div className='p-6 border-b flex flex-col items-center'>
          <h2 className='text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00B388] via-[#0072CE] to-[#0057D9] tracking-tight'>
            Admin Panel
          </h2>
        </div>

        <nav className='flex-1 p-4 mt-2 overflow-y-auto'>
          <ul className='space-y-2'>
            {navigation.map((item) => (
              <li key={item.name}>
                {!item.children ? (
                  <Link
                    href={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2 rounded-xl font-medium transition-all duration-150 group
                      ${pathname === item.href ? 'bg-gradient-to-r from-[#00B388] to-[#0072CE] text-white shadow border-l-4 border-[#0057D9]' : 'text-gray-700 hover:bg-[#F1F8FF] hover:text-[#0072CE]'}
                    `}
                  >
                    <span className={`transition-transform duration-200 ${pathname === item.href ? 'scale-110 text-white' : 'group-hover:text-[#00B388]'}`}>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ) : (
                  <>
                    <button
                      type='button'
                      className={`flex items-center w-full gap-3 px-4 py-2 rounded-xl font-medium transition-all duration-150 focus:outline-none group
                        ${pathname.startsWith(item.href) ? 'bg-gradient-to-r from-[#00B388] to-[#0072CE] text-white shadow border-l-4 border-[#0057D9]' : 'text-gray-700 hover:bg-[#F1F8FF] hover:text-[#0072CE]'}
                      `}
                      onClick={() => toggleMenu(item.name)}
                    >
                      <span className={`transition-transform duration-200 ${pathname.startsWith(item.href) ? 'scale-110 text-white' : 'group-hover:text-[#00B388]'}`}>{item.icon}</span>
                      <span>{item.name}</span>
                      <svg className={`ml-auto w-4 h-4 transition-transform duration-200 ${openMenus[item.name] ? 'rotate-90' : ''} ${pathname.startsWith(item.href) ? 'text-white' : 'text-[#0072CE] group-hover:text-[#00B388]'}`} fill='none' stroke='currentColor' strokeWidth='2' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
                      </svg>
                    </button>
                    {/* Submenu */}
                    <ul className={`ml-4 mt-1 space-y-1 border-l-2 border-[#00B388] transition-all duration-200 overflow-hidden ${openMenus[item.name] ? 'max-h-40' : 'max-h-0'} bg-[#F1F8FF] rounded-lg shadow-inner`}
                      style={{ transition: 'max-height 0.3s', maxHeight: openMenus[item.name] ? '160px' : '0px' }}
                    >
                      {item.children.map((child) => (
                        <li key={child.name}>
                          <Link
                            href={child.href}
                            onClick={() => setIsSidebarOpen(false)}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg font-normal transition-all duration-150 group
                              ${pathname === child.href ? 'bg-gradient-to-r from-[#0072CE] to-[#00B388] text-white border-l-4 border-[#0057D9]' : 'text-gray-700 hover:bg-[#E6F5F1] hover:text-[#00B388]'}
                            `}
                          >
                            <span className={`transition-transform duration-200 ${pathname === child.href ? 'scale-110 text-white' : 'group-hover:text-[#0057D9]'}`}>{child.icon}</span>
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
      </div>
    </>
  );
}
