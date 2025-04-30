"use client";
// import '../globals.css';\
import React from 'react';
import { Roboto } from 'next/font/google';
import Header from '@/components/Header/header2';
// import Footer from '@/components/Footer';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { FaWallet, FaChartLine, FaListUl, FaUserAltSlash, FaSignOutAlt } from 'react-icons/fa';
import Sidebar from './dashboard/components/Sidebar';

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const itemsData = [
  {
    name: 'Placement Analyzer',
    icon: <FaChartLine size={20} />,
    subItems: [
      'Campaigns',
      'YouTube Channels',
      // 'Mobile Apps',
      // 'Quality Analysis',
    ],
  },
  // {
  //   name: 'Negative Lists',
  //   icon: <FaListUl size={20} />,
  //   subItems: [
  //     'Create List',
  //     'Manage Lists',
  //     'Export to Google Ads',
  //   ],
  // },
  {
    name: 'Account',
    icon: <FaUserAltSlash size={20} />,
    subItems: [
      'Google Ads Managers',
      'Profile'
    ],
  },
  {
    name: 'Billing',
    icon: <FaWallet size={20} />,
    subItems: [
      'Overview',
      'Subscriptions',
      'Invoices',
      'Payment Methods',
    ],
  },
  {
    name: 'Logout',
    icon: <FaSignOutAlt size={20} />,
    subItems: [],
  },
];

const PASSWORD = process.env.NEXT_PUBLIC_SITE_PASSWORD;

// export const metadata = {
//   title: 'ACME - Main',
//   description: 'Main Section',
// };

export default function RootLayout({ children }) {
  const [auth, setAuth] = useState(true);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [selectedItem, setSelectedItem] = useState(itemsData[0]);
  const [tempItems, setTempItems] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState(selectedItem.subItems[0]);
  const router = useRouter();
  const pathname = usePathname();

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

  // Update selected items based on URL path
  useEffect(() => {
    const path = pathname.split('/');
    console.info('path', path);

    if (path.includes('billing')) {
      const billingItem = itemsData.find(item => item.name === 'Billing');
      setSelectedItem(billingItem);

      console.info('billingItem', billingItem);

      // Find the corresponding submenu
      const subPath = path[path.length - 1];
      const formattedSubPath = subPath.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      if (billingItem.subItems.includes(formattedSubPath)) {
        setSelectedMenu(formattedSubPath);
      }
    }

    if (path.includes('account')) {
      const accountItem = itemsData.find(item => item.name === 'Account');
      setSelectedItem(accountItem);

      console.info('accountItem', accountItem);
      console.info('path', path);

      // Find the corresponding submenu
      const subPath = path[path.length - 1];
      const formattedSubPath = subPath.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      if (accountItem.subItems.includes(formattedSubPath)) {
        setSelectedMenu(formattedSubPath);
      }
    }
    // Add more path checks for other sections as needed
  }, [pathname]);

  // Handle navigation when billing section is selected
  useEffect(() => {
    // Skip redirection for success and cancel pages
    if (pathname.includes('success') || pathname.includes('cancel')) {
      return;
    }

    if (selectedItem.name === 'Billing' && selectedMenu) {
      const path = `/dashboard/billing/${selectedMenu.toLowerCase().replace(/\s+/g, '-')}`;
      router.push(path);
    }

    if (selectedItem.name === 'Account' && selectedMenu) {
      console.log('selectedItem.name === "Account" && !selectedMenu');
      const path = `/dashboard/account/${selectedMenu.toLowerCase().replace(/\s+/g, '-')}`;
      router.push(path);
    }

  }, [selectedItem, selectedMenu, router, pathname]);

  if (!auth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#040404] via-[#4b4b4b] to-blue-500">
        <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Coming Soon
            </h2>
            <p className="mt-2 text-center text-xl font-bold text-blue-600">
              Acme Ads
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
    );
  }

  return (
    <AuthProvider>
      <Header />
      <main className="flex-1 overflow-auto">
        <div className="flex min-h-screen bg-blue-50">
          <Sidebar
            itemsData={itemsData}
            selectedItem={selectedItem}
            setSelectedItem={setSelectedItem}
            tempItems={tempItems}
            setTempItems={setTempItems}
            selectedMenu={selectedMenu}
            setSelectedMenu={setSelectedMenu}
          />
          <div className="flex-1 transition-all duration-300">
            {children}
          </div>
        </div>
      </main>
      {/* <Footer /> */}
      <Toaster position="top-right" reverseOrder={false} />
    </AuthProvider >
  );
}
