'use client';

import React from 'react';

export default function Dashboard() {
  return (
    <div className='p-6'>
      <h1 className='text-3xl font-bold mb-6 text-black'>Dashboard</h1>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {/* Quick Stats */}
        <div className='bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100'>
          <h2 className='text-lg font-semibold mb-2 text-black'>
            Active Campaigns
          </h2>
          <p className='text-3xl font-bold text-black'>12</p>
        </div>
        <div className='bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100'>
          <h2 className='text-lg font-semibold mb-2 text-black'>
            Total Placements
          </h2>
          <p className='text-3xl font-bold text-black'>1,234</p>
        </div>
        <div className='bg-gray-50 p-6 rounded-lg shadow-md border border-gray-100'>
          <h2 className='text-lg font-semibold mb-2 text-black'>
            Negative Lists
          </h2>
          <p className='text-3xl font-bold text-black'>5</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className='bg-gray-50 p-6 rounded-lg shadow-md mt-6 border border-gray-100'>
        <h2 className='text-xl font-semibold mb-4 text-black'>
          Recent Activity
        </h2>
        <div className='space-y-4'>
          <div className='flex items-center justify-between border-b border-gray-200 pb-4'>
            <div>
              <p className='font-medium text-black'>
                New campaign analysis completed
              </p>
              <p className='text-sm text-gray-700'>
                Campaign: Summer Promotion
              </p>
            </div>
            <span className='text-sm text-gray-700'>2 hours ago</span>
          </div>
          <div className='flex items-center justify-between border-b border-gray-200 pb-4'>
            <div>
              <p className='font-medium text-black'>Negative list updated</p>
              <p className='text-sm text-gray-700'>List: Global Exclusions</p>
            </div>
            <span className='text-sm text-gray-700'>5 hours ago</span>
          </div>
          <div className='flex items-center justify-between'>
            <div>
              <p className='font-medium text-black'>
                New placement analysis started
              </p>
              <p className='text-sm text-gray-700'>Campaign: Winter Sale</p>
            </div>
            <span className='text-sm text-gray-700'>1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
