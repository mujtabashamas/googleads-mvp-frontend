// app/layout.js
"use client";
import '../globals.css'; // Import global styles
import { Roboto } from 'next/font/google'
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { useState } from 'react';

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ['latin'],
  weight: ['400', '500', '700'],
})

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
      <html lang="en">
        <body className={roboto.className}>
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#040404] via-[#4b4b4b] to-purple-500">
            <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
              <div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                  Coming Soon
                </h2>
                <p className="mt-2 text-center text-xl font-bold text-purple-600">
                  ACME
                </p>
                <p className="mt-4 text-center text-sm text-gray-600">
                  Our website is under construction. Please enter the password to preview.
                </p>
              </div>
              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="password"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                    placeholder="Enter password"
                    required
                  />
                </div>
                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}
                <div>
                  <button
                    type="submit"
                    className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body className={`flex flex-col min-h-screen ${roboto.className}`}>
        <AuthProvider>
          <Toaster
            position="top-right"
            reverseOrder={false} />
          {/* <QueryProviderWrapper> */}
          {/* Header Component */}
          {/* <Header /> */}

          {/* Main Content */}
          <main className="flex-1 overflow-auto">
            <div className='bg-gradient-to-b from-white via-blue-200 to-blue-400 min-h-screen flex items-center justify-center'>

              {children}
            </div>
          </main>

          {/* Footer Component */}
          {/* <Footer /> */}
        </AuthProvider>
        {/* </QueryProviderWrapper> */}
      </body>
    </html>
  );
}