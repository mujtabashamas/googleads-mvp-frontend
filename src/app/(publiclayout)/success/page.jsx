import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function SuccessSubscriptionPage() {
  return (
    <div className='max-h-screen flex items-center justify-center bg-gray-50'>
      <div className='max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg'>
        <div className='text-center'>
          <h2 className='mt-6 text-3xl font-bold text-gray-900'>
            Subscription Successful!
          </h2>
          <p className='mt-2 text-sm text-gray-600'>
            Your subscription has been processed successfully. You can now
            access all premium features.
          </p>
        </div>
        <div className='mt-8'>
          <Link href='/dashboard'>
            <Button className='w-full bg-black rounded-2xl'>
              Go to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
