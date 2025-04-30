'use client';

import { useEffect, useState } from 'react';
import {
  getUsers,
  blockUser,
  // deleteUser,
  updateUser,
  addUser,
  // grantUserAccess,
  // resetUserPassword,
} from '@/lib/api-clients/accounts';
import { Card } from '@/components/ui/Card2';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  FaSearch,
  FaEdit,
  FaLock,
  FaTrash,
  FaUserPlus,
  FaCheck,
  FaTimes,
  FaKey,
} from 'react-icons/fa';
import { EditUserModal } from '@/components/admin/EditUserModal';
import { AddUserModal } from '@/components/admin/AddUserModal';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [paymentAdded, setPaymentAdded] = useState(0);
  const [subscribed, setSubscribed] = useState(0);
  const router = useRouter();
  const { user } = useAuth();
  const [editingUser, setEditingUser] = useState(null);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    if (user) {
      if (!isResetPasswordModalOpen) {
        fetchUsers();
      }
    }
  }, [user, page, debouncedSearch]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await getUsers({
        search: debouncedSearch,
        page,
        limit: 10,
      });
      setUsers(response.data);
      setTotalPages(response.data.pages);
      setTotalUsers(response.data.length);
      setPaymentAdded(response.data.filter(u => u.isPaymentMethodAdded).length);
      // get the length of subscribed users from data array
      setSubscribed(response.data.filter(u => u.subscribed).length);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBlock = async (userId, isBlocked) => {
    try {
      const action = isBlocked ? 'unblock' : 'block';
      const confirmed = window.confirm(
        `Are you sure you want to ${action} this user?`
      );

      if (!confirmed) return;

      await blockUser(userId, !isBlocked);
      toast.success(`User ${action}ed successfully`);
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user block:', error);
      toast.error(`Failed to ${isBlocked ? 'unblock' : 'block'} user`);
    }
  };

  const handleDelete = async (userId) => {
    try {
      const confirmed = window.confirm(
        'Are you sure you want to delete this user? This action cannot be undone.'
      );

      if (!confirmed) return;

      await deleteUser(userId);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleSaveEdit = async (updatedData) => {
    try {
      // Update user with updated data and include id in updated data
      await updateUser({ ...updatedData, userId: editingUser._id });
      toast.success('User updated successfully');
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Failed to update user');
    }
  };

  const handleAddUser = async (userData) => {
    try {
      await addUser(userData);
      toast.success('User created successfully');
      setIsAddUserModalOpen(false);
      fetchUsers();
    } catch (error) {
      console.error('Error creating user:', error);
      toast.error('Failed to create user');
    }
  };

  const handleGrantAccess = async (userId, grant) => {
    try {
      const action = grant ? 'approve' : 'reject';
      const confirmed = window.confirm(
        `Are you sure you want to ${action} this user's verification?`
      );

      if (!confirmed) return;

      await grantUserAccess(userId, grant);
      toast.success(`User verification ${action}d successfully`);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user verification:', error);
      toast.error(
        `Failed to ${grant ? 'approve' : 'reject'} user verification`
      );
    }
  };

  const handleResetPassword = async (userId) => {
    try {
      await resetUserPassword(userId, newPassword);
      toast.success('Password updated successfully');
      setNewPassword('');
      setIsResetPasswordModalOpen(false);
      setSelectedUserId(null);
      fetchUsers();
    } catch (error) {
      console.error('Error resetting password:', error);
      toast.error('Failed to update password');
    }
  };

  if (loading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'></div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      {/* Header Section */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        <Card className='p-6 bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200'>
          <div className='text-sm text-[#0072CE] font-semibold mb-1'>Total Users</div>
          <div className='text-2xl font-bold text-gray-900 mt-2'>{totalUsers}</div>
        </Card>
        <Card className='p-6 bg-white border border-[#0072CE] shadow-sm hover:shadow-lg transition-shadow duration-200'>
          <div className='text-sm text-[#00B388] font-semibold mb-1'>Subscribed Users</div>
          <div className='text-2xl font-bold text-[#00B388] mt-2'>{subscribed}</div>
        </Card>
        <Card className='p-6 bg-white border border-[#0057D9] shadow-sm hover:shadow-lg transition-shadow duration-200'>
          <div className='text-sm text-[#0057D9] font-semibold mb-1'>Payment Added Users</div>
          <div className='text-2xl font-bold text-[#0057D9] mt-2'>{paymentAdded}</div>
        </Card>
      </div>

      {/* Search Section */}
      <Card className='p-4 bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200'>
        <div className='flex flex-col md:flex-row gap-4'>
          <div className='flex-1 relative'>
            <FaSearch className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
            <input
              type='text'
              placeholder='Search users...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className='w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#00B388] focus:border-[#00B388] transition-colors duration-150'
            />
          </div>
          <button
            onClick={() => setIsAddUserModalOpen(true)}
            className='inline-flex items-center px-4 py-2 bg-[#0072CE] text-white rounded-lg hover:bg-[#0057D9] transition-colors duration-150 shadow-sm hover:shadow-md'
          >
            <FaUserPlus className='h-4 w-4 mr-2' />
            Add User
          </button>
        </div>
      </Card>

      {/* Users Table */}
      <Card className='overflow-hidden bg-white border border-[#00B388] shadow-sm hover:shadow-lg transition-shadow duration-200'>
        <div className='overflow-x-auto'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead className='bg-[#F7FAFC]'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>User</th>
                <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>Contact</th>
                <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>Status</th>
                {/* <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>Trial</th> */}
                <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>Subscription</th>
                <th className='px-6 py-3 text-left text-xs font-bold text-[#0072CE] uppercase tracking-wider'>Actions</th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-gray-200'>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className='hover:bg-[#F1F8F6] transition-colors duration-150'
                >
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center'>
                      <div className='flex-shrink-0 h-10 w-10 bg-[#E6F7F1] rounded-full flex items-center justify-center'>
                        <span className='text-[#0072CE] font-bold text-sm'>
                          {user.firstName?.[0]}
                          {user.lastName?.[0]}
                        </span>
                      </div>
                      <div className='ml-4'>
                        <div className='text-sm font-bold text-gray-900'>{user.firstName} {user.lastName}</div>
                        <div className='text-xs text-gray-500'>Joined {new Date(user.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='text-sm text-gray-900'>{user.email}</div>
                    {user.phone && (
                      <div className='text-sm text-gray-500'>{user.phone}</div>
                    )}
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='space-y-2'>
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border transition-colors duration-150
                        ${user.isBlocked
                          ? 'bg-red-100 text-red-800 border-red-300'
                          : 'bg-green-100 text-green-800 border-green-300'}
                        `}
                      >
                        {user.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </div>
                  </td>
                  {/* <td className='px-6 py-4 whitespace-nowrap min-w-[200px]'>...</td> */}
                  <td className='px-6 py-4 whitespace-nowrap min-w-[200px]'>
                    <div className='text-sm max-w-[180px]'>
                      {user.isSubscribed ? (
                        <>
                          <div className='font-bold text-gray-900 truncate'>{user.package?.name || 'No Package'}</div>
                          <div className='text-xs text-gray-500 mt-1'>{user.package?.price} {user.package?.duration}</div>
                          <div className='text-xs text-gray-500 mt-1'>{user.remainingCredits}/{user.package?.numberOfCredits} credits</div>
                        </>
                      ) : (
                        <span className='text-gray-500'>Not Subscribed</span>
                      )}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center space-x-2'>
                      <button
                        onClick={() => handleEdit(user)}
                        className='inline-flex items-center px-2 py-1 border border-[#0072CE] text-[#0072CE] hover:bg-[#E6F7F1] rounded-md transition-colors duration-150 text-xs font-semibold shadow-sm hover:shadow-md'
                      >
                        <FaEdit className='h-3.5 w-3.5 mr-1' />Edit
                      </button>
                      <button
                        onClick={() => handleToggleBlock(user._id, user.isBlocked)}
                        className={`inline-flex items-center px-2 py-1 border rounded-md transition-colors duration-150 text-xs font-semibold shadow-sm hover:shadow-md
                          ${user.isBlocked
                            ? 'border-[#00B388] text-[#00B388] hover:bg-[#F1F8F6]'
                            : 'border-[#D92D20] text-[#D92D20] hover:bg-[#FFF1F0]'}
                        `}
                      >
                        <FaLock className='h-3.5 w-3.5 mr-1' />
                        {user.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className='inline-flex items-center px-2 py-1 border border-[#D92D20] text-[#D92D20] hover:bg-[#FFF1F0] rounded-md transition-colors duration-150 text-xs font-semibold shadow-sm hover:shadow-md'
                      >
                        <FaTrash className='h-3.5 w-3.5 mr-1' />Delete
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSelectedUserId(user.id);
                          setIsResetPasswordModalOpen(true);
                        }}
                        className='inline-flex items-center px-2 py-1 border border-[#FFA500] text-[#FFA500] hover:bg-[#FFF7E6] rounded-md transition-colors duration-150 text-xs font-semibold shadow-sm hover:shadow-md'
                      >
                        <FaKey className='h-3.5 w-3.5 mr-1' />Reset Password
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination ... */}
      </Card>

      {isAddUserModalOpen && (
        <AddUserModal
          onClose={() => setIsAddUserModalOpen(false)}
          onSave={handleAddUser}
        />
      )}
      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleSaveEdit}
        />
      )}
      {isResetPasswordModalOpen && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-white rounded-lg p-6 max-w-sm w-full border-2 border-[#FFA500] shadow-lg'>
            <h2 className='text-xl font-bold mb-4 text-[#FFA500]'>Reset User Password</h2>
            <div className='mb-4'>
              <label htmlFor='newPassword' className='block text-sm font-medium text-gray-700 mb-2'>New Password</label>
              <input
                type='password'
                id='newPassword'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FFA500]'
                placeholder='Enter new password'
                minLength='6'
              />
            </div>
            <div className='flex justify-end space-x-3'>
              <button
                onClick={() => {
                  setIsResetPasswordModalOpen(false);
                  setSelectedUserId(null);
                  setNewPassword('');
                }}
                className='px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md border border-gray-300'
              >
                Cancel
              </button>
              <button
                onClick={() => handleResetPassword(selectedUserId)}
                disabled={!newPassword}
                className='px-4 py-2 bg-[#FFA500] text-white rounded-md hover:bg-[#FF8C00] disabled:bg-orange-300 disabled:cursor-not-allowed shadow-sm hover:shadow-md'
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
