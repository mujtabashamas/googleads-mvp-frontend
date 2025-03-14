'use client';
import { useState } from 'react';
import {
  FaBars,
  FaSearch,
  FaAdjust,
  FaRedo,
  FaQuestionCircle,
  FaBell,
  FaUserCircle,
  FaTimes,
} from 'react-icons/fa';
import SearchBar from '../ui/SearchBar';

export default function Header() {
  return (
    <header className='bg-gray-50 shadow-sm w-full py-2'>
      <div className=' flex items-center justify-between p-2'>
        {/* Left: Logo */}
        <div className='pl-2'>
          <img
            src='https://example.com/image.png'
            alt='Acme Ads Logo'
            className='h-10 w-36 sm:w-48'
          />
        </div>

        {/* Center: Navigation Icons */}

        {/* Right: User & Notification Icons */}
        <div className='flex items-center space-x-6 px-4 mt-2'>
          <SearchBar />
          <FaUserCircle
            size={36}
            className='text-blue-700 hover:text-blue-600 cursor-pointer'
          />
        </div>

        {/* Mobile Menu Button */}
        {/* <button
          className='text-gray-800 lg:hidden absolute left-4'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button> */}
      </div>
    </header>
  );
}
