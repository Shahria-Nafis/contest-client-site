import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../utils/axiosInstance';
import { useState } from 'react';
import toast from 'react-hot-toast';

const ManageUsers = () => {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['allUsers'],
    queryFn: async () => {
      const response = await axiosInstance.get('/admin/users');
      return response.data;
    }
  });

  const changeRoleMutation = useMutation({
    mutationFn: async ({ userId, newRole }) => {
      const response = await axiosInstance.put(`/admin/users/${userId}/role`, { role: newRole });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['allUsers']);
      toast.success('Role updated');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to update role');
    }
  });

  const handleRoleChange = (userId, currentRole, newRole) => {
    if (newRole === currentRole) {
      toast('Role unchanged', { icon: 'ℹ️' });
      return;
    }
    changeRoleMutation.mutate({ userId, newRole });
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-primary p-6 md:p-8 shadow-xl text-white">
        <p className="uppercase tracking-[0.2em] text-sm opacity-80">Admin</p>
        <h1 className="text-3xl md:text-4xl font-black">Manage Users</h1>
        <p className="opacity-90 mt-2">Review roles, update permissions, and keep the community safe.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-accent"></span>
        </div>
      ) : (
        <>
          <div className="rounded-3xl overflow-hidden border border-base-300 bg-base-100 shadow-xl">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead className="bg-[#111835] text-white">
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Current Role</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.map((user, index) => (
                    <tr key={user._id} className="hover:bg-[#f5f7fb]">
                      <td className="text-black dark:text-white">{indexOfFirstUser + index + 1}</td>
                      <td>
                        <div className="flex items-center space-x-3">
                          <div className="avatar">
                            <div className="mask mask-squircle w-12 h-12">
                              <img
                                src={user.photoURL || 'https://via.placeholder.com/150'}
                                alt={user.displayName}
                              />
                            </div>
                          </div>
                          <div>
                            <div className="font-semibold text-black dark:text-white">{user.displayName}</div>
                            <p className="text-xs text-black/70 dark:text-white/70">{user.role === 'admin' ? 'Platform owner' : 'Member'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-black dark:text-white">{user.email}</td>
                      <td>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'admin'
                              ? 'bg-red-100 text-red-800'
                              : user.role === 'creator'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <div className="flex justify-end">
                          <select
                            className="select select-sm select-bordered min-w-[120px]"
                            defaultValue={user.role}
                            disabled={changeRoleMutation.isPending}
                            onChange={(e) => handleRoleChange(user._id, user.role, e.target.value)}
                          >
                            <option value="user">user</option>
                            <option value="creator">creator</option>
                            <option value="admin">admin</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center mt-6">
              <div className="join">
                <button
                  className="join-item btn"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  «
                </button>
                <button className="join-item btn">
                  Page {currentPage} of {totalPages}
                </button>
                <button
                  className="join-item btn"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  »
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ManageUsers;
