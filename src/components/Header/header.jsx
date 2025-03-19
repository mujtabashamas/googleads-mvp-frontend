'use client';
import { useState } from 'react';
import { FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import SearchBar from '../ui/SearchBar';
import Button from '../ui/Button';
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className='bg-gray-50 shadow-sm relative'>
      <div className='container mx-auto flex items-center justify-between px-6 py-4'>
        {/* Left: Logo */}
        <div className='flex items-center gap-2'>
          <img
            nitro-lazy-src='https://example.com/image.png'
            decoding='async'
            nitro-lazy-empty=''
            id='MTU2OjIwOQ==-1'
            src='https://example.com/image.png'
            className='h-10 w-36 sm:w-64 sm:h-10'
          />
        </div>

        {/* Center: Navigation (Desktop) */}
        <nav className='hidden lg:flex space-x-6'>
          {['About', 'Features', 'Pricing', 'Blog', 'Help', 'Contact'].map(
            (item, index) => (
              <a
                key={index}
                href='#'
                className='relative text-gray-700 hover:text-blue-700 transition group'
              >
                {item}
                <span className='absolute left-0 bottom-[-2px] h-[2px] w-0 bg-blue-500 transition-all duration-300 ease-in-out group-hover:w-full'></span>
              </a>
            )
          )}
        </nav>

        {/* Right: Desktop Search & CTA */}
        <div className='hidden lg:flex items-center gap-4'>
          <SearchBar />
          <a
            href='#'
            className='bg-blue-600 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-blue-700 transition'
          >
            Join the Waitlist
          </a>
        </div>

        {/* Mobile: Search & Menu Buttons */}
        <div className='lg:hidden flex items-center gap-4'>
          <SearchBar />
          <button
            className='text-blue-700 px-2 py-2 rounded-full font-medium cursor-pointer'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className='lg:hidden bg-white shadow-md absolute w-full left-0 top-20 py-4 z-50'>
          <div className='flex flex-col items-center space-y-4'>
            {['About', 'Features', 'Pricing', 'Blog', 'Help', 'Contact'].map(
              (item, index) => (
                <a
                  key={index}
                  href='#'
                  className='text-gray-700 hover:text-blue-500 transition'
                  onClick={() => setMenuOpen(false)}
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
