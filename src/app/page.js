// pages/index.js
import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 py-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Home Page
      </h1>
      <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-all duration-200">
        Go to Login
      </Link>
    </div>
  );
}
