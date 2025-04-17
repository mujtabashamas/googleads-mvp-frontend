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
import { Eye, FileText } from 'lucide-react';

const formatDateTime = (date) => {
  const d = new Date(date);
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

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
    <div className='w-full min-h-screen bg-white p-8 mt-2 rounded-2xl'>
      {/* Header Section */}
      <div className='max-w-7xl mx-auto mb-8'>
        <h1 className='text-3xl font-bold text-gray-900'>Invoices</h1>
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
        <Card className='max-w-7xl mx-auto shadow-sm border-gray-300'>
          <CardContent className='p-0'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4'>
                    Date
                  </TableHead>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4'>
                    Invoice Number
                  </TableHead>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4'>
                    Amount
                  </TableHead>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4'>
                    Status
                  </TableHead>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4 '>
                    View Invoice
                  </TableHead>
                  <TableHead className='bg-gray-100 font-semibold text-gray-900 px-6 py-4'>
                    Download PDF
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow
                    key={invoice._id}
                    className='border-b border-gray-300 hover:bg-blue-50/30 transition-all duration-200'
                  >
                    <TableCell className='px-6 py-4 text-gray-900 font-medium'>
                      {formatDateTime(invoice.createdAt)}
                    </TableCell>
                    <TableCell className='px-6 py-4 font-medium text-gray-900'>
                      {invoice.invoiceId}
                    </TableCell>
                    <TableCell className='px-6 py-4 text-gray-900'>
                      $
                      {(invoice.amountPaid / 100).toLocaleString('en-GB', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </TableCell>
                    <TableCell className='px-6 py-4'>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          invoice.status === 'paid'
                            ? 'bg-blue-100 text-blue-800 '
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {invoice.status.charAt(0).toUpperCase() +
                          invoice.status.slice(1)}
                      </span>
                    </TableCell>
                    <TableCell className='px-6 py-4'>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => window.open(invoice.url, '_blank')}
                        className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors duration-200 text-sm font-medium cursor-pointer'
                      >
                        View
                      </Button>
                    </TableCell>
                    <TableCell className='px-6 py-4'>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => window.open(invoice.pdf, '_blank')}
                        className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors duration-200 text-sm font-medium cursor-pointer'
                      >
                        PDF
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {invoices.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className='text-center py-12'>
                      <div className='flex flex-col items-center justify-center text-gray-500'>
                        <div className='bg-blue-100 rounded-full p-4 mb-4'>
                          <svg
                            className='w-8 h-8 text-blue-600'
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
