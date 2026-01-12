import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../utils/axiosInstance';
import toast from 'react-hot-toast';
import { FaTrophy } from 'react-icons/fa';
import Swal from 'sweetalert2';

const SubmittedTasks = () => {
  const { contestId } = useParams();
  const queryClient = useQueryClient();

  const { data: contest } = useQuery({
    queryKey: ['contest', contestId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/contests/${contestId}`);
      return response.data;
    },
    enabled: !!contestId
  });

  const { data: submissions = [], isLoading } = useQuery({
    queryKey: ['submissions', contestId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/contests/${contestId}/submissions`);
      return response.data;
    },
    enabled: !!contestId
  });

  const declareWinnerMutation = useMutation({
    mutationFn: async ({ contestId, submissionId }) => {
      const response = await axiosInstance.post(`/contests/${contestId}/declare-winner`, {
        submissionId
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['submissions', contestId]);
      queryClient.invalidateQueries(['contest', contestId]);
      toast.success('Winner declared');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to declare winner');
    }
  });

  const handleDeclareWinner = (submission) => {
    if (contest?.winner && contest.winner.user) {
      toast('Winner already declared', { icon: '⚠️' });
      return;
    }

    const now = new Date();
    const deadline = new Date(contest?.deadline);

    if (now < deadline) {
      toast('You can declare winner after deadline', { icon: '⏳' });
      return;
    }

    Swal.fire({
      title: `Declare ${submission.user.displayName} as winner?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, declare',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#f8d613',
      cancelButtonColor: '#6b7280'
    }).then((res) => {
      if (res.isConfirmed) {
        declareWinnerMutation.mutate({
          contestId: contest._id,
          submissionId: submission._id
        });
      }
    });
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-[#7d39e8] p-6 md:p-8 shadow-2xl text-white">
        <p className="uppercase tracking-[0.2em] text-sm text-white/70">Review</p>
        <h1 className="text-3xl md:text-4xl font-black">
          {contestId ? `Submissions for ${contest?.name || '...'}` : 'All Submissions'}
        </h1>
        <p className="text-white/80 mt-2">Read, score, and crown the winner with confidence.</p>
      </div>

      {contest && (
        <div className="rounded-2xl border border-white/10 bg-[#0f1b47] text-[#fbfcfc] p-4 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-white/70">Contest Status</p>
            <p className="text-lg font-semibold">{contest.winner && contest.winner.user ? 'Winner Declared' : 'Ongoing'}</p>
          </div>
          {contest.winner && contest.winner.user && (
            <span className="px-4 py-2 rounded-full bg-[#f8d613] text-[#111835] text-xs font-bold flex items-center gap-2">
              <FaTrophy /> Winner Locked
            </span>
          )}
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-12">
          <span className="loading loading-spinner loading-lg text-[#f8d613]"></span>
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-12 rounded-3xl border border-dashed border-white/10 bg-[#111835]/40 backdrop-blur">
          <p className="text-xl text-white/80">No submissions yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {submissions.map((submission) => (
            <div
              key={submission._id}
              className="rounded-3xl border border-white/10 bg-black shadow-xl text-white"
            >
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{submission.user.displayName}</h3>
                    <p className="text-sm text-white/80">{submission.user.email}</p>
                    <p className="text-sm text-white/70 mt-1">
                      Submitted: {new Date(submission.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="avatar">
                    <div className="w-16 rounded-full ring ring-[#f8d613] ring-offset-2 ring-offset-[#111835]">
                      <img
                        src={submission.user.photoURL || 'https://via.placeholder.com/150'}
                        alt={submission.user.displayName}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 text-white/90 whitespace-pre-line">
                  <h4 className="font-semibold mb-2 text-[#f8d613]">Submission</h4>
                  <p>{submission.content}</p>
                </div>

                {contestId && !(contest?.winner && contest.winner.user) && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => handleDeclareWinner(submission)}
                      className="btn bg-[#f8d613] hover:bg-[#dcb811] text-[#111835] border-0 gap-2"
                      disabled={declareWinnerMutation.isPending}
                    >
                      <FaTrophy />
                      Declare Winner
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {!contestId && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">Select a contest from "My Created Contests" to view submissions.</p>
          <Link to="/dashboard/creator/my-contests" className="btn btn-primary mt-4">Go to My Created Contests</Link>
        </div>
      )}
    </div>
  );
};

export default SubmittedTasks;
