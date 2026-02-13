import {
  Users,
  Mail,
  MessageSquare,
  CalendarCheck,
  DollarSign,
  Target,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import KPICard from '../components/KPICard';
import StatusBadge from '../components/StatusBadge';
import { prospects, activities, deals, weeklyActivityData, channelPerformance, ownerStats } from '../data/mockData';
import { formatCurrency, formatDateTime, getActivityIcon } from '../utils/helpers';

const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#22c55e', '#64748b'];

const prospectsByStatus = [
  { name: 'New', value: prospects.filter(p => p.status === 'New').length },
  { name: 'Contacted', value: prospects.filter(p => p.status === 'Contacted').length },
  { name: 'Engaged', value: prospects.filter(p => p.status === 'Engaged').length },
  { name: 'Qualified', value: prospects.filter(p => p.status === 'Qualified').length },
  { name: 'Converted', value: prospects.filter(p => p.status === 'Converted').length },
  { name: 'Lost', value: prospects.filter(p => p.status === 'Lost').length },
].filter(s => s.value > 0);

const totalPipelineValue = deals
  .filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost')
  .reduce((sum, d) => sum + d.value, 0);

const recentActivities = [...activities].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
).slice(0, 8);

export default function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Dashboard Overview</h2>
        <p className="text-sm text-slate-500 mt-1">Your GTM outreach performance at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KPICard
          title="Total Prospects"
          value={prospects.length}
          change={12}
          changeLabel="vs last week"
          icon={<Users size={20} />}
          iconBg="bg-blue-50 text-blue-600"
        />
        <KPICard
          title="Emails Sent"
          value={534}
          change={18}
          changeLabel="vs last week"
          icon={<Mail size={20} />}
          iconBg="bg-indigo-50 text-indigo-600"
        />
        <KPICard
          title="Reply Rate"
          value="25%"
          change={4}
          changeLabel="vs last week"
          icon={<MessageSquare size={20} />}
          iconBg="bg-purple-50 text-purple-600"
        />
        <KPICard
          title="Meetings Booked"
          value={38}
          change={22}
          changeLabel="vs last week"
          icon={<CalendarCheck size={20} />}
          iconBg="bg-emerald-50 text-emerald-600"
        />
        <KPICard
          title="Pipeline Value"
          value={formatCurrency(totalPipelineValue)}
          change={15}
          changeLabel="vs last month"
          icon={<DollarSign size={20} />}
          iconBg="bg-amber-50 text-amber-600"
        />
        <KPICard
          title="Win Rate"
          value="14%"
          change={-2}
          changeLabel="vs last month"
          icon={<Target size={20} />}
          iconBg="bg-rose-50 text-rose-600"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Activity Trend */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Weekly Outreach Activity</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyActivityData}>
              <defs>
                <linearGradient id="emailGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="replyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,.05)',
                  fontSize: 13,
                }}
              />
              <Area type="monotone" dataKey="emailsSent" name="Emails Sent" stroke="#3b82f6" fill="url(#emailGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="replies" name="Replies" stroke="#8b5cf6" fill="url(#replyGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="meetings" name="Meetings" stroke="#22c55e" fill="transparent" strokeWidth={2} strokeDasharray="4 4" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Prospects by Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Prospects by Status</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={prospectsByStatus}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {prospectsByStatus.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: 13,
                }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Channel Performance */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Channel Performance</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={channelPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis dataKey="channel" type="category" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} width={70} />
              <Tooltip
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  fontSize: 13,
                }}
              />
              <Bar dataKey="sent" name="Sent" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={14} />
              <Bar dataKey="replied" name="Replied" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={14} />
              <Bar dataKey="meetings" name="Meetings" fill="#22c55e" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Recent Activity</h3>
          <div className="space-y-1 max-h-[260px] overflow-y-auto">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition-colors"
              >
                <span className="mt-0.5 text-base">{getActivityIcon(act.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700">
                    <span className="font-medium">{act.prospectName}</span>
                    <span className="text-slate-400 mx-1.5">·</span>
                    <span className="text-slate-500">{act.company}</span>
                  </p>
                  <p className="text-xs text-slate-400 truncate">{act.type}: {act.subject}</p>
                </div>
                <span className="shrink-0 text-xs text-slate-400 mt-0.5">
                  {formatDateTime(act.date)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Performance */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Team Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Prospects</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Activities (Week)</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Meetings</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pipeline</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {ownerStats.map((stat) => (
                <tr key={stat.owner} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-medium text-slate-700">{stat.owner}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{stat.prospects}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{stat.activitiesThisWeek}</td>
                  <td className="py-3 px-4 text-right text-slate-600">{stat.meetings}</td>
                  <td className="py-3 px-4 text-right text-slate-600 font-medium">{formatCurrency(stat.pipeline)}</td>
                  <td className="py-3 px-4 text-right">
                    <StatusBadge status={`${stat.conversionRate}%`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
