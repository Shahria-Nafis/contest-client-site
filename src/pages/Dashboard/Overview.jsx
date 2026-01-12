import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { FaTrophy, FaUsers, FaChartLine, FaWallet, FaSync } from 'react-icons/fa';
import axiosInstance from '../../utils/axiosInstance';
import { useAuth } from '../../contexts/AuthContext';
import {
  StatsCard,
  ContestBarChart,
  UserGrowthChart,
  CategoryPieChart,
  DataTable,
} from '../../components/DashboardCharts';

const DashboardOverview = () => {
  const { user } = useAuth();

  const { data: contestsData, isLoading: loadingContests, refetch: refetchContests } = useQuery({
    queryKey: ['dashboard-contests'],
    queryFn: async () => {
      const res = await axiosInstance.get('/contests', {
        params: { status: 'approved', sort: 'popular', limit: 50 },
      });
      const list = res.data?.data || [];
      const total = res.data?.pagination?.total || list.length;
      const participants = list.reduce((sum, c) => sum + (c.participantsCount || 0), 0);
      const categories = list.reduce((acc, c) => {
        const key = c.contestType || 'Other';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});
      return { list, total, participants, categories };
    },
  });

  const { data: wins = [], isLoading: loadingWins, refetch: refetchWins } = useQuery({
    queryKey: ['dashboard-wins', user?.uid],
    enabled: !!user,
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user.uid}/wins`);
      return res.data || [];
    },
  });

  const { data: participations = [], isLoading: loadingParticipations, refetch: refetchParts } = useQuery({
    queryKey: ['dashboard-participations', user?.uid],
    enabled: !!user,
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user.uid}/participations`);
      return res.data || [];
    },
  });

  const { data: recentWinners = { recent: [], stats: {} }, isLoading: loadingRecent, refetch: refetchRecent } = useQuery({
    queryKey: ['dashboard-recent-winners'],
    queryFn: async () => {
      const res = await axiosInstance.get('/winners/recent');
      return res.data || { recent: [], stats: {} };
    },
  });

  const totalSpent = useMemo(
    () => participations.reduce((sum, p) => sum + (p.amount || 0), 0),
    [participations]
  );

  const barData = useMemo(() => {
    const list = contestsData?.list || [];
    return list.slice(0, 6).map((c) => ({
      name: c.name,
      participants: c.participantsCount || 0,
      prize: c.prizeMoney || 0,
    }));
  }, [contestsData]);

  const pieData = useMemo(() => {
    const categories = contestsData?.categories || {};
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [contestsData]);

  const growthData = useMemo(() => {
    const monthMap = new Map();
    (recentWinners?.recent || []).forEach((item) => {
      const month = new Date(item.winner?.declaredAt || item.declaredAt || Date.now()).toLocaleString('default', { month: 'short', year: 'numeric' });
      const existing = monthMap.get(month) || { month, users: 0, contests: 0 };
      monthMap.set(month, {
        month,
        users: existing.users + 1,
        contests: existing.contests + 1,
      });
    });
    return Array.from(monthMap.values());
  }, [recentWinners]);

  const winnersTable = useMemo(() => {
    return (recentWinners?.recent || []).map((item) => ({
      name: item.name,
      winner: item.winnerUser?.displayName || 'Winner',
      prize: item.prizeMoney,
      date: item.winner?.declaredAt || item.declaredAt,
      image: item.image,
    }));
  }, [recentWinners]);

  const handleRefresh = () => {
    refetchContests();
    refetchWins();
    refetchParts();
    refetchRecent();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="uppercase tracking-[0.2em] text-xs text-base-content/60">Dashboard</p>
          <h1 className="text-3xl font-black text-base-content">Performance Overview</h1>
          <p className="text-base-content/70 mt-1">Live snapshot of contests, participants, and your wins.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={handleRefresh} className="btn btn-outline btn-sm gap-2">
            <FaSync /> Refresh
          </button>
          <Link to="/all-contests" className="btn btn-primary btn-sm">Explore Contests</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard
          icon={FaChartLine}
          label="Total Approved Contests"
          value={loadingContests ? '…' : contestsData?.total || 0}
          color="primary"
        />
        <StatsCard
          icon={FaUsers}
          label="Total Participants (top 50)"
          value={loadingContests ? '…' : contestsData?.participants || 0}
          color="secondary"
        />
        <StatsCard
          icon={FaTrophy}
          label="My Wins"
          value={loadingWins ? '…' : wins.length}
          color="accent"
        />
        <StatsCard
          icon={FaWallet}
          label="My Spend"
          value={loadingParticipations ? '…' : `৳${totalSpent.toLocaleString('en-BD')}`}
          color="primary"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ContestBarChart data={barData} />
        </div>
        <CategoryPieChart data={pieData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserGrowthChart data={growthData} />
        <DataTable
          loading={loadingRecent}
          columns={[
            { key: 'name', label: 'Contest', render: (row) => (
              <div className="flex items-center gap-3">
                {row.image && <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />}
                <div>
                  <p className="font-semibold">{row.name}</p>
                  <p className="text-xs text-base-content/60">{row.date ? new Date(row.date).toLocaleDateString() : ''}</p>
                </div>
              </div>
            ) },
            { key: 'winner', label: 'Winner' },
            { key: 'prize', label: 'Prize', render: (row) => `৳${(row.prize || 0).toLocaleString('en-BD')}` },
          ]}
          data={winnersTable}
        />
      </div>
    </div>
  );
};

export default DashboardOverview;
