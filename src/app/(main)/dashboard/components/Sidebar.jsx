import React, { useState } from 'react';
import { FaBars, FaPlus } from 'react-icons/fa';

export default function Sidebar({
  itemsData,
  selectedItem,
  setSelectedItem,
  tempItems,
  setTempItems,
  selectedMenu,
  setSelectedMenu,
}) {
  const [arrowPosition, setArrowPosition] = useState(0);
  const [menuOpen, setMenuOpen] = useState(true);

  return (
    // This container is the entire side panel
    <div
      className='relative flex bg-gray-200 px-1'
      onMouseLeave={() => setTempItems(null)} // Hide temp submenu when mouse leaves
    >
      {/* Left column: the narrow sidebar with icons */}
      <div className='w-24 h-screen flex flex-col items-center shadow-xs bg-gray-200'>
        {/* Menu Button */}
        <button
          className='mb-6 hover:bg-gray-300 text-gray-700 p-4 rounded-full cursor-pointer'
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars size={20} />
        </button>

        {/* Create Button */}
        <div className='flex flex-col items-center mb-8'>
          <button className='bg-white text-blue-500 shadow-xl font-bold p-4 rounded-full flex flex-col items-center mb-1 cursor-pointer'>
            <FaPlus size={22} />
          </button>
          <span className='text-xs text-gray-700'>Create</span>
        </div>

        {/* Sidebar Items (icons) */}
        <div className='flex flex-col space-y-8'>
          {itemsData.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedItem(item)}
              onMouseOver={(e) => {
                setTempItems(item);
                // Distance from top of the button to container top
                const offsetTop =
                  e.currentTarget.offsetTop + e.currentTarget.offsetHeight / 2;
                setArrowPosition(offsetTop - 6); // Adjust so arrow centers on item
              }}
              className={`flex flex-col items-center hover:text-blue-600 cursor-pointer ${
                selectedItem === item ? 'text-blue-600' : 'text-gray-700'
              }`}
            >
              {item.icon}
              <span className='text-xs mt-1'>{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Right column: Submenu (appears if hovered or selected) */}
      {menuOpen && (selectedItem || tempItems) && (
        <div
          className={`relative transition-all rounded-lg
            ${tempItems ? 'bg-white' : 'bg-gray-200'}
            w-80
          `}
          onMouseEnter={() => setTempItems(tempItems)} // Keep it open when hovered
          onMouseLeave={() => setTempItems(null)} // Close when we leave
        >
          {/* Arrow pointing to active item */}
          <div
            className='absolute left-[-9px] w-5 h-5 rotate-45'
            style={{
              top: `${arrowPosition}px`,
              backgroundColor: tempItems ? 'white' : '#E5E7EB',
            }}
          />

          {/* Submenu Content */}
          <div className='w-full h-screen p-6 overflow-y-auto'>
            <h2 className='text-xl font-semibold text-black mb-4'>
              {(tempItems || selectedItem).name}
            </h2>
            <ul className='space-y-3 text-black'>
              {(tempItems || selectedItem).subItems.map((sub, i) => (
                <li
                  key={i}
                  className={`cursor-pointer px-6 py-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors ${
                    selectedMenu === sub ? 'bg-blue-200 text-white' : ''
                  }`}
                  onClick={() => {
                    // Selecting a submenu item
                    setSelectedMenu(sub);
                    // Also treat the hovered item as the new selected item
                    if (tempItems) setSelectedItem(tempItems);
                  }}
                >
                  {sub}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
