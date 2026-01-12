import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import { Link } from 'react-router-dom';

const MyWinningContests = () => {
  const { user } = useAuth();

  const { data: wins = [], isLoading, isError } = useQuery({
    queryKey: ['wins', user?.uid],
    queryFn: async () => {
      const response = await axiosInstance.get(`/users/${user.uid}/wins`);
      return response.data;
    },
    enabled: !!user
  });

  return (
    <div className="min-h-screen bg-base-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Winning Contests</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Contests you've won and prizes earned</p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <span className="loading loading-spinner loading-lg text-primary"></span>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="alert alert-error mb-8">
            <span>Failed to load winning contests. Please try again.</span>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && wins.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏆</div>
            <p className="text-gray-600 dark:text-gray-400 text-lg">No winning contests yet</p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">Participate in contests to win prizes</p>
            <Link to="/all-contests" className="btn btn-primary mt-4">
              Browse Contests
            </Link>
          </div>
        )}

        {/* Winning Contests Grid */}
        {!isLoading && wins.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wins.map((contest) => (
              <div
                key={contest._id}
                className="bg-white dark:bg-black rounded-xl shadow-lg border-l-4 border-[#7d39e8] overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Contest Image */}
                {contest.image && (
                  <img
                    src={contest.image}
                    alt={contest.name}
                    className="w-full h-40 object-cover"
                  />
                )}

                {/* Content */}
                <div className="p-6">
                  {/* Crown Icon + Status */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">🏆</span>
                    <span className="badge badge-success font-bold">Won</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {contest.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
                    {contest.description}
                  </p>

                  {/* Prize Info */}
                  <div className="bg-white dark:bg-gray-800 p-3 rounded-lg mb-4">
                    <div className="text-xs text-gray-600 dark:text-gray-400">Prize Money</div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ৳{contest.prizeMoney?.toLocaleString('en-BD') || '0'}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    <span className="badge badge-outline text-xs">{contest.contestType}</span>
                    <span className="badge badge-info text-xs">Status: {contest.status}</span>
                  </div>

                  {/* View Details Button */}
                  <Link
                    to={`/contest/${contest._id}`}
                    className="btn btn-sm btn-primary w-full mt-4"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyWinningContests;
