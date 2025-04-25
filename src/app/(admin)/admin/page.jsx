'use client';
import { useEffect, useState } from 'react';

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
      </div>
    );
  }
}
