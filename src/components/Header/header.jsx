'use client';
import { useState } from 'react';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import SearchBar from '../ui/SearchBar';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className='bg-gray-50 shadow-sm'>
      <div className='container mx-auto flex items-center justify-between px-6 py-4'>
        {/* Left: Logo */}
        <div className='flex items-center gap-2'>
          <img src='/logo.png' alt='Acme Ads Logo' className='h-8 w-auto' />
          <span className='text-lg font-semibold text-gray-800'>
            Acme Ads
          </span>
        </div>

        {/* Center: Navigation */}
        <nav className='hidden md:flex space-x-6'>
          {['About', 'Features', 'Pricing', 'Blog', 'Help', 'Contact'].map(
            (item, index) => (
              <a
                key={index}
                href='#'
                className='relative text-gray-700 hover:text-blue-700 transition group'
              >
                {item}
                {/* Underline animation (right to left) */}
                <span className='absolute left-0 bottom-[-2px] h-[2px] w-0 bg-blue-500 transition-all duration-300 ease-in-out group-hover:w-full'></span>
              </a>
            )
          )}
        </nav>

        {/* Right: Search & CTA */}
        <div className='hidden md:flex items-center gap-4 relative'>
          {/* Search Button */}
          <SearchBar />

          {/* CTA Button */}
          <a
            href='#'
            className='bg-blue-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-blue-700 transition'
          >
            Join the Waitlist
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className='md:hidden text-gray-800'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {menuOpen && (
        <nav className='md:hidden bg-white shadow-md absolute w-full left-0 top-16 py-4 z-50'>
          <div className='flex flex-col items-center space-y-4'>
            {['About', 'Features', 'Pricing', 'Blog', 'Help', 'Contact'].map(
              (item, index) => (
                <a
                  key={index}
                  href='#'
                  className='text-gray-700 hover:text-blue-500 transition'
                >
                  {item}
                </a>
              )
            )}
            <a
              href='#'
              className='bg-blue-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-blue-700 transition'
            >
              Join the Waitlist
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
