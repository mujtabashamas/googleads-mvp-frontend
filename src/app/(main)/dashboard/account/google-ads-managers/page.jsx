'use client';
import { useState, useEffect, useMemo } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import {Button} from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { getAccounts } from '@/lib/api-clients/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BASE_URL } from '@/config';

import { useAuth } from '@/context/AuthContext';

function Accounts() {
  const { user, checkToken } = useAuth();
  // refreshUser()
  const [accounts, setAccounts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await getAccounts();
        if(response.data) {
          setAccounts(response.data);
        }
      } catch (error) {
        console.log(error);
        toast.error('Failed to fetch accounts');
      }
    };

    checkToken();
    fetchAccounts();
  }, []);

  const columns = useMemo(
    () => [
      {
        header: 'Google ID',
        accessorKey: 'googleId',
      },
      {
        header: 'Email',
        accessorKey: 'email',
      },
      {
        header: 'Profile',
        accessorKey: 'profilePhoto',
        cell: ({ row }) => (
          <img
            src={row.original.profile?.photos[0]?.value}
            alt={row.original.profile?.displayName}
            className='h-10 w-10 rounded-full border'
          />
        ),
      },
      {
        header: 'Name',
        accessorKey: 'profileName',
        cell: ({ row }) => (
          <span>{row.original.profile?.displayName}</span>
        ),
      },
      {
        header: 'Access Token',
        accessorKey: 'accessToken',
        cell: ({ row }) => (
          <span className='truncate w-32 block overflow-hidden'>
            {row.original.accessToken}
          </span>
        ),
      },
      // {
      //   header: 'Refresh Token',
      //   accessorKey: 'refreshToken',
      //   cell: ({ row }) => (
      //     <span className='truncate w-32 block overflow-hidden'>
      //       {row.original.refreshToken}
      //     </span>
      //   ),
      // },
      {
        header: 'Action',
        accessorKey: '_id',
        cell: ({ row }) => (
          <button
            className='text-red-500 hover:text-red-700'
            onClick={() => handleDeleteAccount(row.original._id)}
          >
            <FaTrash size={16} />
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: accounts || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleDeleteAccount = (id) => {
    if (!accounts) return;
    setAccounts((prev) => prev.filter((account) => account._id !== id));
    toast.success('Account deleted successfully');
  };

  return (
    <div className="w-full min-h-screen bg-white p-8 mt-2 rounded-2xl">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Google Ads Managers</h1>
        <p className="text-gray-500 mt-2">
          View and manage your linked Google Ads manager accounts
        </p>
      </div>

      <div className="max-w-7xl mx-auto mb-8 flex flex-row justify-end">
        <Link href={`${BASE_URL}/auth/google?userId=${user?.id}`}>
          <Button className="bg-[#1b1aff] hover:bg-[#3535ff] text-white font-semibold px-6 py-2 rounded-lg shadow transition-colors flex items-center gap-2">
            <FaPlus /> Add Account
          </Button>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="shadow-sm border border-gray-300 rounded-2xl overflow-x-auto bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="bg-gray-100 font-semibold text-gray-900 px-6 py-4 text-left whitespace-nowrap"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-300 hover:bg-blue-50/30 transition-all duration-200"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-6 py-4 text-gray-900 align-middle whitespace-nowrap"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <div className="bg-blue-100 rounded-full p-4 mb-4">
                        <svg
                          className="w-8 h-8 text-blue-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-lg font-medium text-gray-900 mb-1">
                        No Google Ads accounts found
                      </p>
                      <p className="text-sm text-gray-500">
                        Your linked Google Ads manager accounts will appear here
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Accounts;
