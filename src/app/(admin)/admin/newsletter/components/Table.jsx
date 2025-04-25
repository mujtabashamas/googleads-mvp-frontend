import React from 'react';
import { Card } from '@/components/ui/Card';
export const Table = ({ subscribers, page, totalPages, setPage }) => {
  return (
    <Card className='overflow-hidden'>
      <div className='sm:overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Email
              </th>
              <th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Date Subscribed
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {subscribers.map((subscriber) => (
              <tr
                key={subscriber._id}
                className='hover:bg-gray-50 transition-colors duration-150'
              >
                <td className='px-4 py-4 whitespace-nowrap'>
                  <div className='text-sm font-medium text-gray-900'>
                    {subscriber.email}
                  </div>
                </td>
                <td className='px-4 py-4 whitespace-nowrap'>
                  <div className='text-sm text-gray-900'>
                    {new Date(subscriber.createdAt).toLocaleDateString()}
                  </div>
                  <div className='text-xs text-gray-500'>
                    {new Date(subscriber.createdAt).toLocaleTimeString()}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className='px-4 py-4 bg-gray-50 border-t border-gray-200'>
        <div className='flex flex-col sm:flex-row items-center justify-between'>
          <p className='text-sm text-gray-700 mb-2 sm:mb-0'>
            Page <span className='font-medium'>{page}</span> of{' '}
            <span className='font-medium'>{totalPages}</span>
          </p>
          <div className='flex space-x-1'>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors duration-150
              ${
                page === i + 1
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-700 hover:bg-purple-50'
              }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};
