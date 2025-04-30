// app/layout.js
"use client";
import '../globals.css'; // Import global styles
import { Roboto } from 'next/font/google'
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { useState } from 'react'
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})
import Header from '@/components/Header/header';

// const PASSWORD = process.env.NEXT_PUBLIC_SITE_PASSWORD;

export default function RootLayout({ children }) {
  const [auth, setAuth] = useState(true);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === PASSWORD) {
      setAuth(true);
      setError("");
    } else {
      setError("Incorrect password");
      setInput("");
    }
  };

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg border border-gray-200 shadow-md">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Coming Soon</h2>
            <p className="mt-2 text-center text-xl font-semibold text-gray-700">Acme Ads</p>
            <p className="mt-4 text-center text-sm text-gray-500">
              Our website is under construction. Please enter the password to preview.
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div>
              <input
                type="password"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#00B388] focus:border-[#00B388] focus:z-10 sm:text-sm transition-colors duration-150"
                placeholder="Enter password"
                required
              />
            </div>
            {error && (
              <p className="text-[#D92D20] text-sm text-center">{error}</p>
            )}
            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-bold rounded-md text-white bg-[#0072CE] hover:bg-[#0057D9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00B388] transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-screen flex flex-col ${roboto.className} bg-gradient-to-br from-[#00B388] via-[#e8f0fe] to-[#0072CE]`}>
      <AuthProvider>
        <Toaster
          position="top-right"
          reverseOrder={false} />
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-5xl mx-auto">
            {children}
          </div>
        </main>
      </AuthProvider>
    </div>
  );
}