import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

export default function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div className='flex items-center bg-blue-100 border border-gray-300 rounded-full shadow-sm px-4 py-2'>
      <input
        type='text'
        placeholder='Search...'
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className='bg-transparent p-2 outline-none w-48 focus:w-64 transition-all duration-300 border-none text-gray-700 placeholder-gray-500'
      />
      <button className='bg-blue-200 text-gray-600 p-2 rounded-full hover:bg-gray-300 transition'>
        <FaSearch size={16} />
      </button>
    </div>
  );
}
