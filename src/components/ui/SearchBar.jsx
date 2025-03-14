'use client';
import { useState, useRef, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);

  // Close search input if clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent page refresh
    if (query.trim() !== '') {
      console.log('Searching for:', query); // Replace with actual search logic
    }
    setQuery('');
    setIsOpen(false); // Close input after searching
  };

  return (
    <div className='relative flex items-center' ref={searchRef}>
      {/* Search Button */}
      <button
        onClick={() => setIsOpen(true)}
        className='bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition-all'
      >
        <FaSearch size={18} />
      </button>

      {/* Search Input (Slides in when isOpen is true) */}
      <form
        onSubmit={handleSearch}
        className={`absolute right-0 flex items-center bg-white border border-gray-300 rounded-full shadow-md px-4 py-2 transition-all duration-300 transform ${
          isOpen
            ? 'translate-x-0 opacity-100 w-48 md:w-64'
            : 'translate-x-10 opacity-0 w-0'
        }`}
      >
        {/* Search Icon inside input */}
        <input
          type='text'
          placeholder='Search...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className='bg-transparent p-2 outline-none w-full text-gray-700 placeholder-gray-500'
          autoFocus
        />{' '}
        <FaSearch className='text-gray-500 mr-2' size={16} />
      </form>
    </div>
  );
}
