'use client';
import { useState, useEffect, useMemo } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { getAccounts } from '@/lib/api-clients/accounts';
import { useRouter } from 'next/navigation';

export default function Accounts() {
  const [accounts, setAccounts] = useState([
    {
      id: '1',
      googleId: '123456789',
      email: 'user@example.com',
      profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
      accessToken: 'REDACTED',
      refreshToken: 'mnop1234qrst5678uvwx',
      userId: 'user123',
    },
    {
      id: '2',
      googleId: '987654321',
      email: 'user@example.com',
      profilePic: 'https://randomuser.me/api/portraits/women/2.jpg',
      accessToken: 'REDACTED',
      refreshToken: 'qrst5678uvwx1234abcd',
      userId: 'user456',
    },
    {
      id: '3',
      googleId: '654321987',
      email: 'user@example.com',
      profilePic: 'https://randomuser.me/api/portraits/men/3.jpg',
      accessToken: 'REDACTED',
      refreshToken: 'uvwx5678abcd1234ijkl',
      userId: 'user789',
    },
  ]);
  const router = useRouter();

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await getAccounts();
        setAccounts(res);
      } catch (error) {
        toast.error('Failed to fetch accounts');
      }
    };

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
        accessorKey: 'profilePic',
        cell: ({ row }) => (
          <img
            src={row.original.profilePic}
            alt='Profile'
            className='h-10 w-10 rounded-full border'
          />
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
      {
        header: 'Refresh Token',
        accessorKey: 'refreshToken',
        cell: ({ row }) => (
          <span className='truncate w-32 block overflow-hidden'>
            {row.original.refreshToken}
          </span>
        ),
      },
      {
        header: 'User ID',
        accessorKey: 'userId',
      },
      {
        header: 'Action',
        accessorKey: 'id',
        cell: ({ row }) => (
          <button
            className='text-red-500 hover:text-red-700'
            onClick={() => handleDeleteAccount(row.original.id)}
          >
            <FaTrash size={16} />
          </button>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: accounts,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleDeleteAccount = (id) => {
    setAccounts((prev) => prev.filter((account) => account.id !== id));
    toast.success('Account deleted successfully');
  };

  return (
    <div className='p-6 bg-white shadow-lg rounded-lg flex-1 min-h-[80vh] overflow-auto'>
      {/* Accounts Section */}
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-3xl font-bold text-gray-800'>Google Accounts</h2>
        <button
          className='bg-blue-200 max-w-fit text-white text-center px-4 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2'
          onClick={() => router.push('/google')}
        >
          <FaPlus />
          Add Account
        </button>
      </div>

      {/* Responsive Table Wrapper */}
      <div className='bg-gray-50 p-6 rounded-lg shadow-md overflow-x-visible'>
        <div className='min-w-[800px]'>
          <table className='w-full border-collapse'>
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className='bg-gray-200'>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className='text-left p-3 border-b text-gray-700 whitespace-nowrap'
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
              {table.getRowModel().rows.map((row) => (
                <tr key={row.id} className='hover:bg-gray-100'>
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className='p-3 border-b text-gray-600 whitespace-nowrap'
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {accounts.length === 0 && (
        <p className='text-center text-gray-500 mt-4'>No accounts found.</p>
      )}
    </div>
  );
}
