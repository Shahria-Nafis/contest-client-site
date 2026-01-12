import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';
import { useAuth } from '../../contexts/AuthContext';
import Swal from 'sweetalert2';

const MyCreatedContests = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: contests = [], isLoading } = useQuery({
    queryKey: ['creatorContests', user?.uid],
    queryFn: async () => {
      const response = await axiosInstance.get(`/users/${user.uid}/created-contests`);
      return response.data;
    },
    enabled: !!user
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axiosInstance.delete(`/contests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['creatorContests', user?.uid]);
      toast.success('Contest deleted');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  });

  const handleDelete = (id, status) => {
    if (status !== 'pending') {
      toast('Only pending contests can be deleted', { icon: '⚠️' });
      return;
    }
    Swal.fire({
      title: 'Delete this contest?',
      text: 'This cannot be undone.',
      icon: 'error',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280'
    }).then((res) => {
      if (res.isConfirmed) deleteMutation.mutate(id);
    });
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
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="uppercase tracking-[0.2em] text-sm opacity-80">Creator Hub</p>
            <h1 className="text-3xl md:text-4xl font-black">My Created Contests</h1>
            <p className="opacity-90 mt-2">Manage your contests, track approvals, and review submissions.</p>
          </div>
          <Link
            to="/dashboard/creator/add-contest"
            className="btn btn-accent px-6"
          >
            + New Contest
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-accent"></span>
        </div>
      ) : contests.length === 0 ? (
        <div className="text-center py-12 rounded-3xl border-2 border-dashed border-base-300 bg-base-200">
          <p className="text-xl mb-4">You haven't created any contests yet.</p>
          <Link to="/dashboard/creator/add-contest" className="btn btn-accent px-6">
            Create Contest
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl overflow-hidden border border-base-300 bg-base-100 shadow-xl">
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Contest</th>
                  <th>Type</th>
                  <th>Prize</th>
                  <th>Participants</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {contests.map((contest) => (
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
                          <p className="text-xs opacity-70">{contest.status === 'pending' ? 'Pending review' : 'Live'}</p>
                        </div>
                      </div>
                    </td>
                    <td>{contest.contestType}</td>
                    <td className="font-semibold">৳{contest.prizeMoney}</td>
                    <td>{contest.participantsCount || 0}</td>
                    <td>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(contest.status)}`}>
                        {contest.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/dashboard/creator/submissions/${contest._id}`}
                          className="btn btn-sm btn-primary"
                          title="See Submissions"
                        >
                          <FaEye />
                        </Link>
                        {contest.status === 'pending' && (
                          <>
                            <Link
                              to={`/dashboard/creator/edit-contest/${contest._id}`}
                              className="btn btn-sm bg-[#f8d613] hover:bg-[#dcb811] text-[#111835] border-0"
                              title="Edit"
                            >
                              <FaEdit />
                            </Link>
                            <button
                              onClick={() => handleDelete(contest._id, contest.status)}
                              className="btn btn-sm bg-red-500 hover:bg-red-600 text-white border-0"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCreatedContests;
