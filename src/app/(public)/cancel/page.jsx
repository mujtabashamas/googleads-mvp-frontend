'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CancelSubscriptionPage() {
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <h2 className='text-3xl font-bold text-[#4a90e2]'>
            Payment Not Completed
          </h2>
          <p className='mt-2 text-sm text-[#4a90e2]'>
            We couldn't process your payment at this time. You can try again with a different payment method or contact our support team for assistance.
          </p>
          <p className='mt-4 text-sm text-[#4a90e2] font-medium'>
            Redirecting to dashboard in {countdown} seconds...
          </p>
        </div>
        <div className='mt-8 space-y-4'>
          <Link href='/dashboard'>
            <Button variant="outline" className='w-full border-[#4a90e2]/20 text-[#4a90e2] hover:bg-[#eaf3fb] rounded-xl py-6 transition-all duration-200'>
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}