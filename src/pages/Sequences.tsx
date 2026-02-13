import StatusBadge from '../components/StatusBadge';
import { sequences } from '../data/mockData';
import { formatDate } from '../utils/helpers';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const sequencePerformance = sequences
  .filter(s => s.status === 'Active')
  .map(s => ({
    name: s.name.length > 18 ? s.name.slice(0, 18) + '...' : s.name,
    replyRate: s.replyRate,
    meetingRate: s.meetingRate,
    enrolled: s.enrolled,
  }));

export default function SequencesPage() {
  const activeSeqs = sequences.filter(s => s.status === 'Active');
  const totalEnrolled = activeSeqs.reduce((sum, s) => sum + s.enrolled, 0);
  const avgReplyRate = activeSeqs.length > 0
    ? Math.round(activeSeqs.reduce((sum, s) => sum + s.replyRate, 0) / activeSeqs.length)
    : 0;
  const avgMeetingRate = activeSeqs.length > 0
    ? Math.round(activeSeqs.reduce((sum, s) => sum + s.meetingRate, 0) / activeSeqs.length)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Sequences</h2>
        <p className="text-sm text-slate-500 mt-1">Manage outreach sequences and track performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Sequences</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{activeSeqs.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Enrolled</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalEnrolled}</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Avg Reply Rate</p>
          <p className="text-2xl font-bold text-purple-600 mt-1">{avgReplyRate}%</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Avg Meeting Rate</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{avgMeetingRate}%</p>
        </div>
      </div>

      {/* Performance Comparison Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Active Sequence Performance</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={sequencePerformance} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              width={140}
            />
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: 13 }}
              formatter={(value, name) => [`${value}%`, name as string]}
            />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="replyRate" name="Reply Rate" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={16} />
            <Bar dataKey="meetingRate" name="Meeting Rate" fill="#22c55e" radius={[0, 4, 4, 0]} barSize={16} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Sequences Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sequences.map((seq) => (
          <div key={seq.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-sm font-semibold text-slate-800">{seq.name}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{seq.steps} steps · {seq.channel} · {seq.owner}</p>
              </div>
              <StatusBadge status={seq.status} />
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Progress</span>
                <span>{seq.enrolled > 0 ? Math.round((seq.completed / seq.enrolled) * 100) : 0}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary-500 transition-all"
                  style={{
                    width: `${seq.enrolled > 0 ? (seq.completed / seq.enrolled) * 100 : 0}%`,
                  }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                <span>{seq.completed} completed</span>
                <span>{seq.enrolled} enrolled</span>
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
              <div>
                <p className="text-[11px] text-slate-400">Reply Rate</p>
                <p className="text-lg font-bold text-purple-600">{seq.replyRate}%</p>
              </div>
              <div>
                <p className="text-[11px] text-slate-400">Meeting Rate</p>
                <p className="text-lg font-bold text-emerald-600">{seq.meetingRate}%</p>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 mt-3">Updated {formatDate(seq.lastUpdated)}</p>
          </div>
        ))}
      </div>

      {/* Sequences Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700">All Sequences</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Channel</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Steps</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Enrolled</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reply %</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Meeting %</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
              </tr>
            </thead>
            <tbody>
              {sequences.map((seq) => (
                <tr key={seq.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-800">{seq.name}</td>
                  <td className="py-3 px-4"><StatusBadge status={seq.status} /></td>
                  <td className="py-3 px-4 text-slate-600">{seq.channel}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{seq.steps}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{seq.enrolled}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{seq.completed}</td>
                  <td className="py-3 px-4 text-right font-medium text-purple-600">{seq.replyRate}%</td>
                  <td className="py-3 px-4 text-right font-medium text-emerald-600">{seq.meetingRate}%</td>
                  <td className="py-3 px-4 text-slate-500">{seq.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
