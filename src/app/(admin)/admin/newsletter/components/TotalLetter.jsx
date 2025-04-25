import React from 'react';
import { Card } from '@/components/ui/Card';

export const TotalLetter = ({ subscribers }) => {
  return (
    <div className='grid grid-cols-1 gap-4'>
      <Card className='p-4 sm:p-6'>
        <div className='text-sm text-gray-500'>
          Total Newsletter Subscribers
        </div>
        <div className='text-2xl font-bold text-gray-900 mt-2'>
          {subscribers.length}
        </div>
      </Card>
    </div>
  );
};
