import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../contexts/AuthContext';
import axiosInstance from '../../utils/axiosInstance';
import { FaTrophy, FaCalendarAlt, FaUsers } from 'react-icons/fa';
import Pagination from '../../components/Pagination';
import { useState } from 'react';

const MyParticipatedContests = () => {
  const { user } = useAuth();
  const [page, setPage] = useState(1);

  const { data: participations = [], isLoading } = useQuery({
    queryKey: ['participations', user?.uid],
    queryFn: async () => {
      const response = await axiosInstance.get(`/users/${user.uid}/participations`);
      return response.data;
    },
    enabled: !!user
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(participations.length / itemsPerPage);
  const paginatedData = participations.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <FaUsers className="text-3xl text-blue-600 dark:text-blue-400" />
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Participated Contests</h2>
      </div>

      {isLoading ? (
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : participations.length === 0 ? (
        <div className="bg-blue-50 dark:bg-blue-900/20 p-8 rounded-lg text-center">
          <p className="text-gray-600 dark:text-gray-300 text-lg">You haven't participated in any contests yet.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-4">
            {paginatedData.map((participation) => (
              <div
                key={participation._id}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition border-l-4 border-blue-500"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {participation.contest?.name || 'Contest'}
                    </h3>
                    <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-2">
                        <FaCalendarAlt /> Deadline: {new Date(participation.contest?.deadline).toLocaleDateString()}
                      </span>
                      <span>Amount Paid: <span className="font-bold text-green-600 dark:text-green-400">৳{participation.amount}</span></span>
                      <span>Status: <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-xs font-bold">{participation.paymentStatus}</span></span>
                    </div>
                  </div>
                  <button className="btn btn-sm btn-primary">View Details</button>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center">
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MyParticipatedContests;
