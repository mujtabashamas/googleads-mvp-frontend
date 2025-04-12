'use client';
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import {
  FaUserAltSlash,
  FaChartLine,
  FaListUl,
  FaWallet,
  FaSignOutAlt,
} from 'react-icons/fa';
import MenuSection from './components/MenuSection';

const itemsData = [
  {
    name: 'Placement Analyzer',
    icon: <FaChartLine size={20} />,
    subItems: [
      'Websites',
      'YouTube Channels',
      'Mobile Apps',
      'Quality Analysis',
    ],
  },
  {
    name: 'Negative Lists',
    icon: <FaListUl size={20} />,
    subItems: [
      'Create List',
      'Manage Lists',
      'Export to Google Ads',
    ],
  },
  {
    name: 'Account',
    icon: <FaUserAltSlash size={20} />,
    subItems: [
      'Google Ads Link',
      'API Settings',
      'Profile',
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

export default function Dashboard() {
  const [selectedItem, setSelectedItem] = useState(itemsData[0]);
  const [tempItems, setTempItems] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState(selectedItem.subItems[0]);

  return (
    <div className='flex min-h-screen bg-gray-50'>
      {/* Left side: Sidebar (with integrated submenu) */}
      <Sidebar
        itemsData={itemsData}
        selectedItem={selectedItem}
        setSelectedItem={setSelectedItem}
        tempItems={tempItems}
        setTempItems={setTempItems}
        selectedMenu={selectedMenu}
        setSelectedMenu={setSelectedMenu}
      />

      {/* Right side: Main content */}
      <div className='flex-1 p-6 transition-all duration-300'>
        <MenuSection selectedMenu={selectedMenu} selectedItem={selectedItem} />
      </div>
    </div>
  );
}
