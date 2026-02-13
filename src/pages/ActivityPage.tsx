import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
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
import { activities, weeklyActivityData } from '../data/mockData';
import { formatDateTime, getActivityIcon } from '../utils/helpers';
import type { OutreachChannel, ActivityType } from '../data/types';

export default function ActivityPage() {
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<OutreachChannel | 'All'>('All');
  const [typeFilter, setTypeFilter] = useState<ActivityType | 'All'>('All');

  const channels: (OutreachChannel | 'All')[] = ['All', 'Email', 'LinkedIn', 'Phone', 'Twitter'];
  const types: (ActivityType | 'All')[] = [
    'All', 'Email Sent', 'Email Opened', 'Email Replied',
    'LinkedIn Message', 'LinkedIn Connect', 'Call Made', 'Meeting Booked',
  ];

  const filtered = useMemo(() => {
    let result = [...activities].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          a.prospectName.toLowerCase().includes(q) ||
          a.company.toLowerCase().includes(q) ||
          a.subject.toLowerCase().includes(q)
      );
    }

    if (channelFilter !== 'All') result = result.filter((a) => a.channel === channelFilter);
    if (typeFilter !== 'All') result = result.filter((a) => a.type === typeFilter);

    return result;
  }, [search, channelFilter, typeFilter]);

  // Activity summary stats
  const stats = useMemo(() => {
    const today = activities.filter(a => a.date.startsWith('2026-02-12'));
    return {
      totalToday: today.length,
      emailsSent: activities.filter(a => a.type === 'Email Sent').length,
      replies: activities.filter(a => a.type === 'Email Replied').length,
      meetings: activities.filter(a => a.type === 'Meeting Booked').length,
    };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Outreach Activity</h2>
        <p className="text-sm text-slate-500 mt-1">Track all touchpoints across channels</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Activities Today', value: stats.totalToday, color: 'bg-blue-500' },
          { label: 'Emails Sent', value: stats.emailsSent, color: 'bg-indigo-500' },
          { label: 'Replies', value: stats.replies, color: 'bg-purple-500' },
          { label: 'Meetings Booked', value: stats.meetings, color: 'bg-emerald-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className={`h-2 w-2 rounded-full ${stat.color}`} />
              <span className="text-xs font-medium text-slate-500">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Activity Trend Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Weekly Trend</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={weeklyActivityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: 13 }} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="emailsSent" name="Emails" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="replies" name="Replies" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="meetings" name="Meetings" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar dataKey="connections" name="Connections" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-primary-300 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <Filter size={14} className="text-slate-400" />

        <select
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value as OutreachChannel | 'All')}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-primary-300"
        >
          {channels.map((c) => (
            <option key={c} value={c}>{c === 'All' ? 'All Channels' : c}</option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as ActivityType | 'All')}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-primary-300"
        >
          {types.map((t) => (
            <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
          ))}
        </select>

        <span className="ml-auto text-xs text-slate-400">{filtered.length} activities</span>
      </div>

      {/* Activity Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {filtered.map((act) => (
          <div key={act.id} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-lg">
              {getActivityIcon(act.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-sm font-medium text-slate-800">{act.prospectName}</span>
                <span className="text-xs text-slate-400">{act.company}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">{act.channel}</span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5">{act.type}: {act.subject}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs text-slate-400">{formatDateTime(act.date)}</span>
                <span className="text-xs text-slate-400">by {act.owner}</span>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  act.outcome === 'Positive' || act.outcome === 'Interested' || act.outcome === 'Confirmed' || act.outcome === 'Closed Won'
                    ? 'bg-green-50 text-green-600'
                    : act.outcome === 'No Reply' || act.outcome === 'Pending'
                    ? 'bg-slate-100 text-slate-500'
                    : 'bg-blue-50 text-blue-600'
                }`}>{act.outcome}</span>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-slate-400">
            No activities match your filters
          </div>
        )}
      </div>
    </div>
  );
}
