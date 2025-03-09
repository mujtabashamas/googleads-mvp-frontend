'use client';
import { useState } from 'react';
import {
  FaUser,
  FaRegMoneyBillAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();
  const { setUser } = useAuth();

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        setUser(null);
        router.push('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <>
      {/* Mobile Sidebar Toggle Button */}
      <button
        className='fixed top-4 left-4 text-blue-700 hover:text-blue-900 transition-colors duration-200 md:hidden z-50'
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:relative z-40 w-64 bg-gradient-to-b from-blue-200 via-blue-400 to-blue-800  p-5 transition-transform duration-300 ease-in-out min-h-[90vh] shadow-2xl
          ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } md:translate-x-0 md:flex md:flex-col rounded-lg`}
      >
        <h2 className='text-2xl font-bold mb-8 text-center text-white tracking-wide'>
          Dashboard
        </h2>

        <nav className='flex-1'>
          <ul className='space-y-6'>
            <li
              className={`relative p-3 flex items-center gap-3 cursor-pointer rounded-lg transition-all duration-300
                ${
                  activeTab === 'profile'
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-blue-200 text-gray-700 hover:bg-blue-100'
                }`}
              onClick={() => {
                setActiveTab('profile');
                setIsSidebarOpen(false);
              }}
            >
              {activeTab === 'profile' && (
                <span className='absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-white rounded-r-full' />
              )}
              <FaUser className='text-lg' />
              <span>Profile</span>
            </li>

            <li
              className={`relative p-3 flex items-center gap-3 cursor-pointer rounded-lg transition-all duration-300
                ${
                  activeTab === 'billing'
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-blue-200 text-gray-700 hover:bg-blue-100'
                }`}
              onClick={() => {
                setActiveTab('billing');
                setIsSidebarOpen(false);
              }}
            >
              {activeTab === 'billing' && (
                <span className='absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-white rounded-r-full' />
              )}
              <FaRegMoneyBillAlt className='text-lg' />
              <span>Billing</span>
            </li>

            {/* Logout Button */}
            <li>
              <button
                onClick={handleLogout}
                className='w-full p-3 flex items-center gap-3 cursor-pointer rounded-lg transition-all duration-300 bg-red-500/80 hover:bg-red-600 hover:text-white shadow-md'
              >
                <FaSignOutAlt className='text-lg' />
                <span>Logout</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Footer */}
        <div className='mt-auto pt-6 border-t border-blue-500'>
          <div className='text-sm text-white/80 text-center'>
            <p>© 2025 GOOGLEADS</p>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden'
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
}
