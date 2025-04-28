'use client';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SuccessSubscriptionPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const redirect = setTimeout(() => {
      router.push('/dashboard');
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <div className='w-full h-full flex items-center justify-center'>
      <div className='max-w-md w-full space-y-8 p-8 bg-white rounded-xl shadow-lg border border-[#4a90e2]/20'>
        <div className='text-center'>
          <div className='flex justify-center mb-6'>
            <div className='w-16 h-16 bg-[#4a90e2] rounded-full flex items-center justify-center'>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <h2 className='text-3xl font-bold text-gray-900'>
            Subscription Successful!
          </h2>
          <p className='mt-2 text-sm text-gray-600'>
            Your subscription has been processed successfully. You can now
            access all premium features.
          </p>
          <p className='mt-4 text-sm text-[#4a90e2] font-medium'>
            Redirecting to dashboard in {countdown} seconds...
          </p>
        </div>
        <div className='mt-8'>
          <Link href='/dashboard'>
            <Button className='w-full bg-gradient-to-r from-[#4a90e2] to-[#357abd] hover:from-[#357abd] hover:to-[#2d6aa7] text-white rounded-xl py-6 transition-all duration-200'>
              Go to Dashboard Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}