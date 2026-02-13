import { useState, useMemo } from 'react';
import { Search, Filter, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { prospects } from '../data/mockData';
import { formatDate, getRelativeDate, getPriorityColor } from '../utils/helpers';
import type { ProspectStatus, Priority } from '../data/types';

type SortKey = 'name' | 'company' | 'status' | 'priority' | 'lastContacted' | 'nextFollowUp';
type SortDir = 'asc' | 'desc';

export default function Prospects() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProspectStatus | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'All'>('All');
  const [ownerFilter, setOwnerFilter] = useState<string>('All');
  const [sortKey, setSortKey] = useState<SortKey>('nextFollowUp');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const owners = useMemo(() => ['All', ...new Set(prospects.map(p => p.owner))], []);
  const statuses: (ProspectStatus | 'All')[] = ['All', 'New', 'Contacted', 'Engaged', 'Qualified', 'Converted', 'Lost'];
  const priorities: (Priority | 'All')[] = ['All', 'High', 'Medium', 'Low'];

  const filtered = useMemo(() => {
    let result = [...prospects];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.company.toLowerCase().includes(q) ||
          p.email.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q)
      );
    }

    if (statusFilter !== 'All') result = result.filter((p) => p.status === statusFilter);
    if (priorityFilter !== 'All') result = result.filter((p) => p.priority === priorityFilter);
    if (ownerFilter !== 'All') result = result.filter((p) => p.owner === ownerFilter);

    result.sort((a, b) => {
      const aVal = a[sortKey] ?? '';
      const bVal = b[sortKey] ?? '';
      const cmp = String(aVal).localeCompare(String(bVal));
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [search, statusFilter, priorityFilter, ownerFilter, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  function SortIcon({ column }: { column: SortKey }) {
    if (sortKey !== column) return <ChevronDown size={14} className="text-slate-300" />;
    return sortDir === 'asc' ? (
      <ChevronUp size={14} className="text-primary-600" />
    ) : (
      <ChevronDown size={14} className="text-primary-600" />
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Prospects</h2>
        <p className="text-sm text-slate-500 mt-1">Manage and track your outreach targets</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, company, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-primary-300 focus:ring-2 focus:ring-primary-100"
          />
        </div>

        <div className="flex items-center gap-1.5 text-sm text-slate-500">
          <Filter size={14} />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ProspectStatus | 'All')}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-primary-300"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value as Priority | 'All')}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-primary-300"
        >
          {priorities.map((p) => (
            <option key={p} value={p}>{p === 'All' ? 'All Priorities' : p}</option>
          ))}
        </select>

        <select
          value={ownerFilter}
          onChange={(e) => setOwnerFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-primary-300"
        >
          {owners.map((o) => (
            <option key={o} value={o}>{o === 'All' ? 'All Owners' : o}</option>
          ))}
        </select>

        <span className="ml-auto text-xs text-slate-400">{filtered.length} prospects</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {[
                  { key: 'name' as SortKey, label: 'Name' },
                  { key: 'company' as SortKey, label: 'Company' },
                  { key: 'status' as SortKey, label: 'Status' },
                  { key: 'priority' as SortKey, label: 'Priority' },
                  { key: 'lastContacted' as SortKey, label: 'Last Contacted' },
                  { key: 'nextFollowUp' as SortKey, label: 'Next Follow-Up' },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => toggleSort(col.key)}
                    className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer select-none hover:text-slate-700"
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.label}
                      <SortIcon column={col.key} />
                    </span>
                  </th>
                ))}
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
                <th className="py-3 px-4 w-10" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <>
                  <tr
                    key={p.id}
                    className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors"
                    onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
                  >
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-slate-800">{p.name}</p>
                        <p className="text-xs text-slate-400">{p.title}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{p.company}</td>
                    <td className="py-3 px-4"><StatusBadge status={p.status} /></td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${getPriorityColor(p.priority)}`}>
                        {p.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 text-xs">{formatDate(p.lastContacted)}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs font-medium ${
                        p.nextFollowUp && new Date(p.nextFollowUp) <= new Date()
                          ? 'text-red-600'
                          : 'text-slate-500'
                      }`}>
                        {getRelativeDate(p.nextFollowUp)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500 text-xs">{p.owner}</td>
                    <td className="py-3 px-4">
                      {expandedId === p.id ? (
                        <ChevronUp size={16} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={16} className="text-slate-400" />
                      )}
                    </td>
                  </tr>
                  {expandedId === p.id && (
                    <tr key={`${p.id}-detail`} className="bg-slate-50">
                      <td colSpan={8} className="px-4 py-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Contact</p>
                            <p className="text-sm text-slate-600">{p.email}</p>
                            <a className="inline-flex items-center gap-1 text-xs text-primary-600 mt-1 hover:underline">
                              <ExternalLink size={11} /> LinkedIn
                            </a>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Sequence</p>
                            <p className="text-sm text-slate-600">{p.sequence}</p>
                            <p className="text-xs text-slate-400 mt-0.5">Step {p.sequenceStep} · Source: {p.source}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Notes</p>
                            <p className="text-sm text-slate-600">{p.notes}</p>
                            <div className="flex gap-1 mt-2">
                              {p.tags.map(tag => (
                                <span key={tag} className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] text-slate-600">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-slate-400">
            No prospects match your filters
          </div>
        )}
      </div>
    </div>
  );
}
