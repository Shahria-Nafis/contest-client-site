import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../utils/axiosInstance';
import { FaCheck, FaTimes, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';
import Pagination from '../../components/Pagination';

const ManageContests = () => {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading } = useQuery({
    queryKey: ['pendingContests'],
    queryFn: async () => {
      const response = await axiosInstance.get('/contests', { params: { status: 'pending', limit: 100 } });
      return response.data;
    }
  });
  const contests = data?.data || [];
  const totalPages = Math.max(1, Math.ceil(contests.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const visibleContests = contests.slice(start, start + pageSize);

  const approveMutation = useMutation({
    mutationFn: async (id) => {
      const response = await axiosInstance.put(`/admin/contests/${id}/approve`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['pendingContests']);
      toast.success('Contest approved');
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Approve failed')
  });

  const rejectMutation = useMutation({
    mutationFn: async (id) => {
      const response = await axiosInstance.put(`/admin/contests/${id}/reject`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['pendingContests']);
      toast('Contest rejected', { icon: '⚠️' });
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Reject failed')
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axiosInstance.delete(`/admin/contests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['pendingContests']);
      toast.success('Contest deleted');
    },
    onError: (error) => toast.error(error.response?.data?.message || 'Delete failed')
  });

  const handleApprove = async (id, name) => {
    const res = await Swal.fire({
      title: `Approve "${name}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'OK',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#10b981', // emerald
      cancelButtonColor: '#6b7280'
    });
    if (res.isConfirmed) approveMutation.mutate(id);
  };

  const handleReject = async (id, name) => {
    const res = await Swal.fire({
      title: `Reject "${name}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Reject',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#f59e0b', // amber
      cancelButtonColor: '#6b7280'
    });
    if (res.isConfirmed) rejectMutation.mutate(id);
  };

  const handleDelete = async (id, name) => {
    const res = await Swal.fire({
      title: `Delete "${name}"?`,
      text: 'This cannot be undone.',
      icon: 'error',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ef4444', // red
      cancelButtonColor: '#6b7280'
    });
    if (res.isConfirmed) deleteMutation.mutate(id);
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge badge-warning',
      approved: 'badge badge-success',
      rejected: 'badge badge-error'
    };
    return badges[status] || 'badge badge-info';
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-primary p-6 md:p-8 shadow-xl text-white">
        <p className="uppercase tracking-[0.2em] text-sm opacity-80">Admin</p>
        <h1 className="text-3xl md:text-4xl font-black">Manage Contests</h1>
        <p className="opacity-90 mt-2">Approve, reject, or remove contests with a clean overview.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-accent"></span>
        </div>
      ) : contests.length === 0 ? (
        <div className="text-center py-12 rounded-3xl border-2 border-dashed border-base-300 bg-base-200">
          <p className="text-xl">No contests found.</p>
        </div>
      ) : (
        <div className="rounded-3xl overflow-hidden border border-base-300 bg-base-100 shadow-xl">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Contest</th>
                  <th>Creator</th>
                  <th>Type</th>
                  <th>Prize</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visibleContests.map((contest) => (
                  <tr key={contest._id} className="hover:bg-base-200">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar">
                          <div className="mask mask-squircle w-12 h-12">
                            <img src={contest.image} alt={contest.name} />
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold">{contest.name}</div>
                          <div className="text-xs opacity-70">{contest.participantsCount || 0} participants</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-sm">{contest.creator?.displayName || 'Unknown'}</div>
                      <div className="text-xs opacity-70">{contest.creator?.email}</div>
                    </td>
                    <td>{contest.contestType}</td>
                    <td className="font-semibold">৳{contest.prizeMoney}</td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(contest.status)}`}>
                        {contest.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        {contest.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleApprove(contest._id, contest.name)}
                              className="btn btn-sm bg-emerald-500 hover:bg-emerald-600 text-white border-0"
                              title="Confirm"
                              disabled={approveMutation.isPending}
                            >
                              <FaCheck />
                            </button>
                            <button
                              onClick={() => handleReject(contest._id, contest.name)}
                              className="btn btn-sm bg-amber-400 hover:bg-amber-500 text-[#0f1b47] border-0"
                              title="Reject"
                              disabled={rejectMutation.isPending}
                            >
                              <FaTimes />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleDelete(contest._id, contest.name)}
                          className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-0"
                          title="Delete"
                          disabled={deleteMutation.isPending}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 flex justify-center">
            <Pagination page={currentPage} pages={totalPages} onPageChange={setPage} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageContests;
