'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getUserInvoices } from '@/lib/api-clients/billing';
import { formatDate } from '@/lib/utils';
import { Loading } from '@/components/ui/loading';

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        const response = await getUserInvoices();
        if (response.data) {
          setInvoices(response.data);
        }
      } catch (error) {
        console.error('Error fetching invoices:', error);
        setError(error.message || 'Failed to fetch invoices');
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Loading />
      </div>
    );
  }

  return (
    <div className='max-w-7xl mx-auto p-8 ml-7'>
      {/* Header Section */}
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 '>Invoices</h1>
        <p className='text-gray-500 mt-2'>
          View your past transactions and invoices
        </p>
      </div>

      {error ? (
        <Card>
          <CardContent className='p-6'>
            <div className='text-center text-red-600'>
              <p>{error}</p>
              <Button
                variant='outline'
                onClick={() => window.location.reload()}
                className='mt-4'
              >
                Try Again
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className='overflow-hidden shadow-sm'>
          <CardHeader className='bg-gray-50 border-b border-gray-100 p-6'>
            <CardTitle className='text-xl font-semibold text-gray-900'>
              Invoice History
            </CardTitle>
          </CardHeader>
          <CardContent className='p-0'>
            <Table>
              <TableHeader>
                <TableRow className='bg-gray-50'>
                  <TableHead className='font-semibold text-gray-900'>
                    Date
                  </TableHead>
                  <TableHead className='font-semibold text-gray-900'>
                    Invoice Number
                  </TableHead>
                  <TableHead className='font-semibold text-gray-900'>
                    Amount
                  </TableHead>
                  <TableHead className='font-semibold text-gray-900'>
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow
                    key={invoice._id}
                    className='hover:bg-gray-50 transition-colors duration-150'
                  >
                    <TableCell className='py-4 text-gray-900 font-medium'>
                      {formatDate(invoice.createdAt)}
                    </TableCell>
                    <TableCell className='font-medium text-gray-900'>
                      {invoice.invoiceId}
                    </TableCell>
                    <TableCell className='text-gray-900'>
                      $
                      {(invoice.amountPaid / 100).toLocaleString('en-GB', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          invoice.status === 'paid'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {invoice.status.charAt(0).toUpperCase() +
                          invoice.status.slice(1)}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className='text-center py-12'>
                      <div className='flex flex-col items-center justify-center text-gray-500'>
                        <div className='bg-gray-100 rounded-full p-4 mb-4'>
                          <svg
                            className='w-8 h-8'
                            fill='none'
                            viewBox='0 0 24 24'
                            stroke='currentColor'
                          >
                            <path
                              strokeLinecap='round'
                              strokeLinejoin='round'
                              strokeWidth={1.5}
                              d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                            />
                          </svg>
                        </div>
                        <p className='text-lg font-medium text-gray-900 mb-1'>
                          No Invoices Found
                        </p>
                        <p className='text-sm text-gray-500'>
                          Your invoice history will appear here
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
