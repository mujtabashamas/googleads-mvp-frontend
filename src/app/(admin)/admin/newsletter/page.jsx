'use client';

import { useEffect, useState } from 'react';
import { getNewsletterRequests } from '@/lib/api-clients/admin';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { TotalLetter } from './components/TotalLetter';
import { Search } from './components/Search';
import { Table } from './components/Table';

export default function NewsletterPage() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');

  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchSubscribers();
    }
  }, [user, page, search]);

  const fetchSubscribers = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 10,
        search,
      };
      const response = await getNewsletterRequests(params);
      setSubscribers(response.data.requests);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching newsletter subscribers:', error);
      toast.error('Failed to fetch newsletter subscribers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600'></div>
      </div>
    );
  }

  return (
    <div className='flex flex-col gap-4 w-full'>
      {/* Header Section */}
      <TotalLetter subscribers={subscribers} />

      {/* Search Section */}
      <Search search={search} setSearch={setSearch} />

      {/* Newsletter Subscribers Table */}
      <Table
        subscribers={subscribers}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
      />
    </div>
  );
}
