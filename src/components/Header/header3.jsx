'use client';
import { useState, useEffect } from 'react';
import { FaUserCircle, FaChevronDown, FaSearch } from 'react-icons/fa';
import SearchBar from '../ui/SearchBar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  const { user, checkToken } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    checkToken();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/logout', {
        method: 'POST',
        credentials: 'include',
      });

      if (response.ok) {
        router.push('/login');
      }
    } catch (error) {
      console.error('Logout failed:', error);
    }
    setDropdownOpen(false);
  };

  return (
    <header className='bg-white border-b border-gray-200 w-full py-2'>
      <div className='flex items-center justify-between p-2'>
        {/* Left: Logo */}
        <div className='pl-2'>
          <img
            src='https://example.com/image.png'
            alt='Acme Ads Logo'
            className='h-10 w-36 sm:w-48'
          />
        </div>

        {/* Right: User Profile & Logout */}
        <div className='relative inline-block text-left'>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className='flex items-center text-gray-700 hover:bg-gray-50 px-3 py-2 rounded-md transition-all'
          >
            <FaUserCircle size={24} className='text-gray-500' />
            <span className='ml-2 text-sm font-medium'>
              {user?.name || user?.email}
            </span>
            <FaChevronDown className='ml-1 text-gray-500' size={12} />
          </button>

          {dropdownOpen && (
            <div className='absolute right-0 mt-2 w-56 rounded-lg bg-white shadow-xl border border-gray-100 z-50'>
              <div className='py-2'>
                <div className='px-4 py-2 text-xs font-medium text-gray-600 border-b border-gray-100'>
                  {user?.email}
                </div>
                <button
                  onClick={handleLogout}
                  className='block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all'
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
