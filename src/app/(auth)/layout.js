// components/Layout.js
import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* Header could go here if you like */}
      {children}
    </div>
  );
}
