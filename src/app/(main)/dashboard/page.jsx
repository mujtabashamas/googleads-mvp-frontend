'use client';
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import {
  FaUserAltSlash,
  FaSpeakerDeck,
  FaTrophy,
  FaTools,
  FaWallet,
  FaUserCog,
  FaChartLine,
} from 'react-icons/fa';
import MenuSection from './components/MenuSection';

const itemsData = [
  {
    name: 'Placement Analyzer',
    icon: <FaChartLine size={20} />,
    subItems: ['Overview', 'Insights and Reports'],
  },
  // {
  //   name: 'Account',
  //   icon: <FaUserAltSlash size={20} />,
  //   subItems: [
  //     'Performance',
  //     'Budget',
  //     'Notifications',
  //     'Sub-account Settings',
  //   ],
  // },
  // {
  //   name: 'Campaigns',
  //   icon: <FaSpeakerDeck size={20} />,
  //   subItems: [
  //     'Overview',
  //     'Insights and Reports',
  //     'Campaigns',
  //     'Change History',
  //   ],
  // },
  // {
  //   name: 'Goals',
  //   icon: <FaTrophy size={20} />,
  //   subItems: ['Conversions', 'Measurements'],
  // },
  // {
  //   name: 'Tools',
  //   icon: <FaTools size={20} />,
  //   subItems: [
  //     'Planning',
  //     'Shared Library',
  //     'Data Manager',
  //     'Troubleshooting',
  //     'Bulk Actions',
  //     'Budgets and Bidding',
  //   ],
  // },
  // {
  //   name: 'Billing',
  //   icon: <FaWallet size={20} />,
  //   subItems: [
  //     'Invoices Overview',
  //     'Billing Setup',
  //     'Payment Profiles',
  //     'Documents',
  //     'Promotions',
  //     'Account Budgets',
  //     'Advertiser Verification',
  //   ],
  // },
  // {
  //   name: 'Admin',
  //   icon: <FaUserCog size={20} />,
  //   subItems: [
  //     'Manager Account Settings',
  //     'Preferences',
  //     'Notifications',
  //     'Access and Security',
  //     'API Center',
  //   ],
  // },
];

export default function Dashboard() {
  const [selectedItem, setSelectedItem] = useState(itemsData[0]); // Default selection
  const [tempItems, setTempItems] = useState(null);
  const [selectedMenu, setSelectedMenu] = useState(selectedItem.subItems[0]);

  return (
    <div className='flex min-h-screen'>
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
      <div className='flex-1'>
        <MenuSection selectedMenu={selectedMenu} selectedItem={selectedItem} />
      </div>
    </div>
  );
}
