'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Sidebar from './components/Sidebar';
import UserProfile from './components/UserProfile';
import Billing from './components/Billing';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProfileContent />
    </Suspense>
  );
}

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('profile');
  const { user } = useAuth();
  useEffect(() => {
    if (user) {
      if (!user.twoFAVerified) {
        router.push('/code-verification');
      }
    }
  }, [user]);

  // Handle query-based navigation
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'billing' || tab === 'profile') {
      setActiveTab(tab);
    }
  }, [searchParams]);

  // Update URL query when tab changes
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    router.push(`/dashboard/account?tab=${tab}`);
  };

  return (
    <div className='flex flex-col gap-4 md:flex-row min-h-[80vh] bg-gray-200'>
      <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} />

      <div className='flex-1'>
        {activeTab === 'profile' ? <UserProfile /> : <Billing />}
      </div>
    </div>
  );
}
