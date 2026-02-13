import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import StatusBadge from '../components/StatusBadge';
import { deals, pipelineByStage } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/helpers';
import type { DealStage } from '../data/types';

const STAGE_COLORS: Record<DealStage, string> = {
  'Discovery': '#3b82f6',
  'Demo Scheduled': '#6366f1',
  'Proposal Sent': '#8b5cf6',
  'Negotiation': '#f59e0b',
  'Closed Won': '#22c55e',
  'Closed Lost': '#ef4444',
};

const STAGE_ORDER: DealStage[] = ['Discovery', 'Demo Scheduled', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'];

export default function Pipeline() {
  const activeDeals = deals.filter(d => d.stage !== 'Closed Won' && d.stage !== 'Closed Lost');
  const totalPipeline = activeDeals.reduce((sum, d) => sum + d.value, 0);
  const weightedPipeline = activeDeals.reduce((sum, d) => sum + d.value * (d.probability / 100), 0);
  const wonDeals = deals.filter(d => d.stage === 'Closed Won');
  const wonValue = wonDeals.reduce((sum, d) => sum + d.value, 0);

  const dealsByStage = useMemo(() => {
    const grouped: Record<string, typeof deals> = {};
    STAGE_ORDER.forEach(stage => {
      const stageDeals = deals.filter(d => d.stage === stage);
      if (stageDeals.length > 0) grouped[stage] = stageDeals;
    });
    return grouped;
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Pipeline</h2>
        <p className="text-sm text-slate-500 mt-1">Track deals from discovery to close</p>
      </div>

      {/* Pipeline Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Pipeline</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(totalPipeline)}</p>
          <p className="text-xs text-slate-400 mt-1">{activeDeals.length} active deals</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Weighted Pipeline</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(weightedPipeline)}</p>
          <p className="text-xs text-slate-400 mt-1">Probability-adjusted</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Won This Month</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(wonValue)}</p>
          <p className="text-xs text-slate-400 mt-1">{wonDeals.length} deal(s)</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Avg Deal Size</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {formatCurrency(activeDeals.length > 0 ? Math.round(totalPipeline / activeDeals.length) : 0)}
          </p>
          <p className="text-xs text-slate-400 mt-1">Active pipeline</p>
        </div>
      </div>

      {/* Pipeline Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Pipeline by Stage</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={pipelineByStage}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="stage" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 12, fill: '#94a3b8' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v / 1000}K`}
            />
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: 13 }}
              formatter={(value) => [formatCurrency(value as number), 'Value']}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={48}>
              {pipelineByStage.map((entry) => (
                <Cell key={entry.stage} fill={STAGE_COLORS[entry.stage as DealStage] || '#94a3b8'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Kanban-style Stage Columns */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(dealsByStage).map(([stage, stageDeals]) => (
          <div key={stage} className="bg-white rounded-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <div className="flex items-center gap-2">
                <div
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: STAGE_COLORS[stage as DealStage] }}
                />
                <h4 className="text-sm font-semibold text-slate-700">{stage}</h4>
              </div>
              <span className="text-xs text-slate-400">
                {stageDeals.length} · {formatCurrency(stageDeals.reduce((s, d) => s + d.value, 0))}
              </span>
            </div>
            <div className="divide-y divide-slate-50 p-2">
              {stageDeals.map((deal) => (
                <div key={deal.id} className="rounded-lg p-3 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-800">{deal.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{deal.company} · {deal.contactName}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">{formatCurrency(deal.value)}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">{deal.owner}</span>
                      <span className="text-[11px] text-slate-400">·</span>
                      <span className="text-[11px] text-slate-400">{deal.probability}% prob</span>
                    </div>
                    <span className="text-[11px] text-slate-400">Close: {formatDate(deal.expectedClose)}</span>
                  </div>
                  {/* Probability bar */}
                  <div className="mt-2 h-1 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${deal.probability}%`,
                        backgroundColor: STAGE_COLORS[deal.stage],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Deals Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-semibold text-slate-700">All Deals</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Deal</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Stage</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Value</th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Probability</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Expected Close</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Owner</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((deal) => (
                <tr key={deal.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4">
                    <p className="font-medium text-slate-800">{deal.name}</p>
                    <p className="text-xs text-slate-400">{deal.company}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-600">{deal.contactName}</td>
                  <td className="py-3 px-4"><StatusBadge status={deal.stage} /></td>
                  <td className="py-3 px-4 text-right font-medium text-slate-700">{formatCurrency(deal.value)}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${deal.probability}%`,
                            backgroundColor: STAGE_COLORS[deal.stage],
                          }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{deal.probability}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-500 text-xs">{formatDate(deal.expectedClose)}</td>
                  <td className="py-3 px-4 text-slate-500 text-xs">{deal.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
