import React from 'react';
import { Card } from '@/components/ui/Card';
import { FaSearch } from 'react-icons/fa';

export const Search = ({ search, setSearch }) => {
  return (
    <Card className='p-4'>
      <div className='flex flex-col md:flex-row gap-4'>
        <div className='flex-1 relative'>
          <FaSearch className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
          <input
            type='text'
            placeholder='Search emails...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500'
          />
        </div>
      </div>
    </Card>
  );
};
