'use client';
import { useState } from 'react';
import { FaUserCircle, FaChevronDown, FaSearch } from 'react-icons/fa';
import SearchBar from '../ui/SearchBar';

export default function Header() {
  // Example user accounts (Replace with actual API data)
  const userAccounts = [
    { id: 1, username: 'JohnDoe' },
    { id: 2, username: 'AcmeCorp' },
  ];

  // Store selected account (default to the first one)
  const [selectedAccount, setSelectedAccount] = useState(
    userAccounts[0] || null
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleAccountSelect = (account) => {
    setSelectedAccount(account);
    setDropdownOpen(false);
  };

  return (
    <header className='bg-gray-50 shadow-sm w-full py-2'>
      <div className='flex items-center justify-between p-2'>
        {/* Left: Logo */}
        <div className='pl-2'>
          <img
            src='https://example.com/image.png'
            alt='Acme Ads Logo'
            className='h-10 w-36 sm:w-48'
          />
        </div>

        {/* Center: Search Bar + Search Icon */}
        <div className='flex items-center space-x-4'>
          <SearchBar />
          <div className='relative inline-block text-left'>
            <button
              onClick={() =>
                userAccounts.length > 1 && setDropdownOpen(!dropdownOpen)
              }
              className='flex items-center text-blue-700 hover:text-blue-800'
            >
              <FaUserCircle size={32} />
              <span className='ml-2 font-medium'>
                {selectedAccount?.username}
              </span>
              {userAccounts.length > 1 && <FaChevronDown className='ml-1' />}
            </button>

            {/* Dropdown only when multiple accounts exist */}
            {dropdownOpen && userAccounts.length > 1 && (
              <div className='origin-top-right absolute right-0 mt-2 w-44 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50'>
                <ul className='py-1'>
                  {userAccounts.map((account) => (
                    <li key={account.id}>
                      <button
                        onClick={() => handleAccountSelect(account)}
                        className='block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                      >
                        {account.username}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right: User Profile & Account Selector */}
      </div>
    </header>
  );
}
