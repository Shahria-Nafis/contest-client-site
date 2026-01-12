import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import axiosInstance from '../utils/axiosInstance';
import { useForm } from 'react-hook-form';
import ContestCard from '../components/ContestCard';
import {
  FaArrowLeft,
  FaClock,
  FaUsers,
  FaDollarSign,
  FaCrown,
  FaCheck,
  FaDownload,
  FaTimes,
  FaCalendarAlt,
  FaTag,
  FaInfoCircle,
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const ContestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [timeLeft, setTimeLeft] = useState({});
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const { data: contest = {}, isLoading, refetch } = useQuery({
    queryKey: ['contest', id],
    queryFn: async () => {
      const response = await axiosInstance.get(`/contests/${id}`);
      return response.data;
    },
  });

  const { data: regStatus = { registered: false }, refetch: refetchStatus } = useQuery({
    queryKey: ['registrationStatus', id],
    queryFn: async () => {
      if (!user) return { registered: false };
      const response = await axiosInstance.get(`/contests/${id}/registration-status`);
      return response.data;
    },
    enabled: !!user,
  });

  const { data: relatedContests = { data: [] } } = useQuery({
    queryKey: ['relatedContests', contest.contestType],
    queryFn: async () => {
      if (!contest.contestType) return { data: [] };
      const response = await axiosInstance.get(
        `/contests?status=approved&type=${contest.contestType}&limit=4&exclude=${id}`
      );
      return response.data;
    },
    enabled: !!contest.contestType && !!id,
  });

  const submitMutation = useMutation({
    mutationFn: async (data) => {
      const response = await axiosInstance.post(`/contests/${id}/submissions`, {
        content: data.content,
      });
      return response.data;
    },
    onSuccess: () => {
      toast.success('Task submitted successfully!');
      setShowSubmitModal(false);
      reset();
      refetch();
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Submission failed');
    },
  });

  useEffect(() => {
    if (!contest.deadline) return;

    const timer = setInterval(() => {
      const now = new Date();
      const deadline = new Date(contest.deadline);
      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft({ ended: true });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds, ended: false });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [contest.deadline]);

  const gallery = useMemo(() => {
    if (contest.gallery && contest.gallery.length) return contest.gallery;
    return contest.image ? [contest.image] : [];
  }, [contest.gallery, contest.image]);

  const requirementList = useMemo(() => {
    if (!contest.taskInstruction) return [];
    return contest.taskInstruction.split('\n').filter(Boolean).slice(0, 6);
  }, [contest.taskInstruction]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!contest._id) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Contest not found</h1>
        <button onClick={() => navigate('/all-contests')} className="btn btn-primary">
          <FaArrowLeft /> Back to Contests
        </button>
      </div>
    );
  }

  const isContestEnded = timeLeft.ended;
  const hasRegistered = regStatus.registered;

  return (
    <div className="min-h-screen bg-base-100">
      {/* Hero */}
      <div className="bg-linear-to-br from-primary to-secondary text-white py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          <button
            onClick={() => navigate('/all-contests')}
            className="flex items-center gap-2 text-white/90 hover:text-white transition"
          >
            <FaArrowLeft /> Back to All Contests
          </button>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="uppercase tracking-[0.2em] text-xs text-white/70">Contest detail</p>
              <h1 className="text-3xl md:text-4xl font-black leading-tight">{contest.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <span className="badge badge-outline bg-white/10 text-white border-white/30 flex items-center gap-2">
                  <FaTag /> {contest.contestType || 'General'}
                </span>
                <span className="badge bg-white text-primary font-semibold">৳{contest.prizeMoney} prize</span>
                <span className="badge bg-white/20 border-white/40">Deadline: {new Date(contest.deadline).toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl px-4 py-3 flex items-center gap-4">
              <div className="text-3xl font-black">{contest.participantsCount || 0}</div>
              <div className="text-sm text-white/80 leading-snug">Registered participants</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 lg:px-0 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Gallery */}
            {gallery.length > 0 && (
              <div className="rounded-2xl overflow-hidden border border-base-300 bg-base-100 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                  <div className="md:col-span-2 h-72 md:h-full">
                    <img src={gallery[0]} alt={contest.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-1 gap-1 h-full">
                    {gallery.slice(1, 5).map((img, idx) => (
                      <img key={idx} src={img} alt={`${contest.name}-${idx}`} className="w-full h-full object-cover" />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Overview */}
            <div className="rounded-2xl border border-base-300 bg-base-100 shadow-lg p-6 space-y-4">
              <div className="flex items-center gap-2 text-base-content/70 text-sm">
                <FaInfoCircle /> Overview
              </div>
              <p className="text-base-content leading-relaxed">{contest.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-xs text-primary font-semibold uppercase">Entry Fee</p>
                  <p className="text-xl font-bold text-primary">৳{contest.price}</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/5 border border-secondary/20">
                  <p className="text-xs text-secondary font-semibold uppercase">Prize Money</p>
                  <p className="text-xl font-bold text-secondary">৳{contest.prizeMoney}</p>
                </div>
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                  <p className="text-xs text-accent font-semibold uppercase">Deadline</p>
                  <p className="text-base font-semibold text-base-content">{new Date(contest.deadline).toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="rounded-2xl border border-base-300 bg-base-100 shadow-lg p-6 space-y-4">
              <div className="flex items-center gap-2 text-base-content/70 text-sm">
                <FaCheck /> Task Requirements
              </div>
              <div className="bg-base-200/60 rounded-xl p-4 text-sm text-base-content/80 whitespace-pre-wrap">
                {contest.taskInstruction}
              </div>
              {requirementList.length > 0 && (
                <ul className="space-y-2 text-sm text-base-content/80 list-disc list-inside">
                  {requirementList.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Winner */}
            {contest.winner?.user && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 shadow-lg p-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-2xl">
                  <FaCrown />
                </div>
                <div>
                  <p className="text-sm text-amber-700 font-semibold">Winner declared</p>
                  <p className="text-lg font-bold text-amber-900">{contest.winner.user.displayName}</p>
                  <p className="text-sm text-amber-700">Declared on {new Date(contest.winner.declaredAt).toLocaleDateString()}</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Countdown */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-lg space-y-4">
              <h3 className="font-bold text-base-content flex items-center gap-2">
                <FaClock className="text-primary" /> Time Remaining
              </h3>
              {isContestEnded ? (
                <div className="text-center py-6 rounded-xl bg-base-200 border border-base-300">
                  <p className="text-xl font-bold text-base-content">Contest Ended</p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'Days', value: timeLeft.days || 0 },
                    { label: 'Hours', value: timeLeft.hours || 0 },
                    { label: 'Mins', value: timeLeft.minutes || 0 },
                    { label: 'Secs', value: timeLeft.seconds || 0 },
                  ].map((item) => (
                    <div key={item.label} className="bg-primary/5 border border-primary/20 p-3 rounded-xl">
                      <div className="text-2xl font-bold text-primary">{item.value}</div>
                      <p className="text-xs text-base-content/70">{item.label}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Key info */}
            <div className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-lg space-y-3">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-base-content/70">
                  <FaUsers className="text-primary" /> Participants
                </span>
                <span className="font-bold text-base-content">{contest.participantsCount || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-base-content/70">
                  <FaDollarSign className="text-primary" /> Prize Money
                </span>
                <span className="font-bold text-base-content">৳{contest.prizeMoney}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2 text-base-content/70">
                  <FaCalendarAlt className="text-primary" /> Deadline
                </span>
                <span className="font-semibold text-base-content text-sm">{new Date(contest.deadline).toLocaleString()}</span>
              </div>
            </div>

            {/* Actions */}
            {!user ? (
              <button
                onClick={() => navigate('/login', { state: { from: `/contest/${id}` } })}
                className="btn w-full bg-primary text-white border-0"
              >
                Login to Join Contest
              </button>
            ) : isContestEnded ? (
              <button disabled className="btn w-full bg-base-200 text-base-content/60 border-0 cursor-not-allowed">
                Contest Ended
              </button>
            ) : !hasRegistered ? (
              <button
                onClick={() => navigate(`/payment/${id}`)}
                className="btn w-full bg-primary text-white border-0"
              >
                <FaCheck /> Register Now (৳{contest.price})
              </button>
            ) : (
              <>
                <button disabled className="btn w-full bg-primary text-white border-0 cursor-default">
                  <FaCheck /> Registered
                </button>
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="btn w-full btn-outline border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <FaDownload /> Submit Task
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Related Contests Section */}
      {relatedContests.data && relatedContests.data.length > 0 && (
        <div className="bg-base-200/50 py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-base-content mb-2">
                Similar Contests
              </h2>
              <p className="text-base-content/70">
                More contests in {contest.contestType || 'this category'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedContests.data.slice(0, 4).map((relatedContest) => (
                <ContestCard key={relatedContest._id} contest={relatedContest} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-base-100 border border-base-300 rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-base-content">Submit Your Task</h2>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-base-content/50 hover:text-base-content transition"
              >
                <FaTimes size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit((data) => submitMutation.mutate(data))} className="space-y-4">
              <textarea
                {...register('content', { required: 'Task content is required' })}
                placeholder="Paste your submission link, file content, or describe your work..."
                className="textarea textarea-bordered w-full bg-base-100"
                rows="6"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="btn flex-1 btn-ghost"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="btn flex-1 bg-primary text-white border-0"
                >
                  {submitMutation.isPending ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      Submitting...
                    </>
                  ) : (
                    'Submit'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContestDetails;
 
