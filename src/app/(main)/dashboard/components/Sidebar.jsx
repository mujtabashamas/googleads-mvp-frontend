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
    <div className={`flex-shrink-0 transition-all duration-300 ease-in-out ${menuOpen ? 'w-[450px]' : 'w-26'} m-2`}>
      {/* Sidebar container */}
      <div className='fixed top-19 left-0 h-[calc(100vh-64px)] flex m-2'>
        {/* Left column: the narrow sidebar with icons */}
        <div className='w-24 h-[calc(100vh-80px)] flex flex-col items-center bg-white shadow-lg z-20 rounded-2xl'>
          {/* Menu Button */}
          <button
            className='mt-6 mb-6 hover:bg-blue-50 text-gray-600 p-3.5 rounded-full cursor-pointer transition-colors duration-200'
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars size={20} />
          </button>

          {/* Create Button */}
          <div className='flex flex-col items-center mb-10'>
            <button className='bg-blue-600 text-white shadow-md hover:bg-blue-700 font-medium p-3.5 rounded-full flex flex-col items-center mb-2 cursor-pointer transition-colors duration-200'>
              <FaPlus size={20} />
            </button>
            <span className='text-sm text-gray-600'>Create</span>
          </div>

          {/* Sidebar Items (icons) */}
          <div className='flex flex-col space-y-8 flex-grow'>
            {itemsData.map((item, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (item.name === 'Logout') {
                    // Handle logout logic here
                    console.log('Logout clicked');
                  } else {
                    setSelectedItem(item);
                  }
                }}
                onMouseOver={(e) => {
                  if (item.subItems.length > 0) {
                    setTempItems(item);
                    const offsetTop =
                      e.currentTarget.offsetTop + e.currentTarget.offsetHeight / 2;
                    setArrowPosition(offsetTop - 6);
                  }
                }}
                className={`flex flex-col items-center hover:text-blue-600 cursor-pointer transition-colors duration-200 ${selectedItem === item ? 'text-blue-600' : 'text-gray-600'
                  }`}
              >
                {item.icon}
                <span className='text-xs mt-1 font-medium'>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right column: Submenu (appears if hovered or selected) */}
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${menuOpen ? 'w-[345px] opacity-100' : 'w-0 opacity-0'}`}>
          {(selectedItem || tempItems) && (selectedItem || tempItems).subItems.length > 0 && (
            <div
              className='h-[calc(100vh-80px)] bg-white shadow-lg ml-5 rounded-2xl'
              onMouseEnter={() => setTempItems(tempItems)}
              onMouseLeave={() => setTempItems(null)}
            >
              {/* Submenu Content */}
              <div className='w-full h-full p-6 overflow-y-auto'>
                <h2 className='text-xl font-medium text-gray-900 mb-5 pb-2 border-b border-gray-100'>
                  {(tempItems || selectedItem).name}
                </h2>
                <ul className='space-y-3'>
                  {(tempItems || selectedItem).subItems.map((sub, i) => (
                    <li
                      key={i}
                      onClick={() => {
                        setSelectedMenu(sub);
                        if (tempItems) setSelectedItem(tempItems);
                      }}
                      className='px-3'
                    >
                      <div
                        className={`
                          px-5 py-3 rounded-full flex items-center cursor-pointer
                          transition-all duration-200 hover:bg-gray-50
                          ${selectedMenu === sub
                            ? 'bg-blue-50 text-blue-700 font-medium shadow-sm'
                            : 'text-gray-600'
                          }
                        `}
                      >
                        <span className='flex-grow'>{sub}</span>
                        {selectedMenu === sub && (
                          <div className='h-2 w-2 rounded-full bg-blue-600 ml-2'></div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
