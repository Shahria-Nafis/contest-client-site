import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

/**
 * Dashboard Stats Cards Component
 */
export const StatsCard = ({ icon: Icon, label, value, trend, color = 'primary' }) => {
  return (
    <div className={`bg-base-100 border border-base-300 rounded-2xl p-6 hover:shadow-lg transition`}>
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center`}>
          <Icon className={`text-2xl text-${color}`} />
        </div>
        {trend && (
          <span className={`text-sm font-semibold ${trend > 0 ? 'text-success' : 'text-error'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <p className="text-base-content/70 text-sm mb-1">{label}</p>
      <p className="text-3xl font-bold text-base-content">{value}</p>
    </div>
  );
};

/**
 * Contest Performance Bar Chart
 */
export const ContestBarChart = ({ data }) => {
  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-base-content mb-6">Contest Performance</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0,0,0,0.8)',
              border: '1px solid #666',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend />
          <Bar dataKey="participants" name="Participants" fill="#6366f1" radius={[8, 8, 0, 0]} />
          <Bar dataKey="prize" name="Prize Money" fill="#14b8a6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

/**
 * User Growth Line Chart
 */
export const UserGrowthChart = ({ data }) => {
  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-base-content mb-6">User Growth Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="month" stroke="#666" />
          <YAxis stroke="#666" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0,0,0,0.8)',
              border: '1px solid #666',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: '#6366f1', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="contests"
            stroke="#f97316"
            strokeWidth={2}
            dot={{ fill: '#f97316', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

/**
 * Category Distribution Pie Chart
 */
export const CategoryPieChart = ({ data }) => {
  const COLORS = ['#6366f1', '#14b8a6', '#f97316', '#ec4899', '#8b5cf6', '#06b6d4'];

  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl p-6">
      <h3 className="text-xl font-bold text-base-content mb-6">Contests by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={100}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0,0,0,0.8)',
              border: '1px solid #666',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

/**
 * Data Table Component
 */
export const DataTable = ({ columns, data, loading }) => {
  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-base-200 border-b border-base-300">
              {columns.map((col) => (
                <th key={col.key} className="px-6 py-4 text-left text-sm font-bold text-base-content">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-8 text-center">
                  <span className="loading loading-spinner loading-sm"></span>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-8 text-center text-base-content/50">
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr key={idx} className="border-b border-base-300 hover:bg-base-200/50 transition">
                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 text-sm text-base-content">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default {
  StatsCard,
  ContestBarChart,
  UserGrowthChart,
  CategoryPieChart,
  DataTable,
};
