import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { FaCrown, FaTrophy, FaArrowLeft } from 'react-icons/fa';

const Leaderboard = () => {
  const { data: leaderboard = [], isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const response = await axiosInstance.get('/leaderboard');
      return response.data;
    }
  });

  return (
    <div className="min-h-screen bg-base-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-[#7d39e8] text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/" className="flex items-center gap-2 text-white hover:opacity-80 transition mb-6 w-fit">
            <FaArrowLeft /> Back
          </Link>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-3 mb-3">
              <FaCrown className="text-yellow-300" />
              Contest Winners Leaderboard
              <FaCrown className="text-yellow-300" />
            </h1>
            <p className="text-lg opacity-90">Ranked by number of contest wins</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="text-center py-16">
            <FaTrophy className="text-6xl text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No winners yet. Be the first to win a contest!
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {leaderboard.map((entry, index) => {
              const medalColor =
                index === 0 ? 'from-yellow-400 to-yellow-600' :
                index === 1 ? 'from-gray-400 to-gray-600' :
                index === 2 ? 'from-orange-400 to-orange-600' :
                'from-blue-400 to-blue-600';

              const medalIcon = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`;

              return (
                <div
                  key={entry.user._id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden border-l-4 border-primary"
                >
                  <div className="p-6 flex items-center gap-6">
                    {/* Rank Badge */}
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full bg-[#7d39e8] flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                      {medalIcon}
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        {entry.user.photoURL && (
                          <img
                            src={entry.user.photoURL}
                            alt={entry.user.displayName}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1">
                            {entry.user.displayName}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {entry.user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Wins Badge */}
                    <div className="flex-shrink-0 text-right">
                      <div className="text-3xl font-bold text-primary">
                        {entry.wins}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {entry.wins === 1 ? 'Win' : 'Wins'}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="h-1 bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-full bg-[#7d39e8]"
                      style={{
                        width: `${(entry.wins / leaderboard[0].wins) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Podium Summary */}
        {leaderboard.length >= 3 && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 2nd Place */}
            <div className="order-1 md:order-none">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden text-center h-full flex flex-col">
                <div className="bg-black text-white p-6">
                  <div className="text-5xl mb-2">🥈</div>
                  <h4 className="font-bold text-lg">{leaderboard[1].user.displayName}</h4>
                </div>
                <div className="flex-1 flex items-center justify-center p-6">
                  <div>
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">
                      {leaderboard[1].wins}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">Wins</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 1st Place */}
            <div className="order-0 md:order-none">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl overflow-hidden text-center h-full flex flex-col transform scale-105">
                <div className="bg-[#7d39e8] text-white p-6">
                  <div className="text-6xl mb-2">🥇</div>
                  <h4 className="font-bold text-lg">{leaderboard[0].user.displayName}</h4>
                </div>
                <div className="flex-1 flex items-center justify-center p-6">
                  <div>
                    <p className="text-5xl font-bold text-primary">
                      {leaderboard[0].wins}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">Wins</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="order-2 md:order-none">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden text-center h-full flex flex-col">
                <div className="bg-black text-white p-6">
                  <div className="text-5xl mb-2">🥉</div>
                  <h4 className="font-bold text-lg">{leaderboard[2].user.displayName}</h4>
                </div>
                <div className="flex-1 flex items-center justify-center p-6">
                  <div>
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">
                      {leaderboard[2].wins}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">Wins</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
