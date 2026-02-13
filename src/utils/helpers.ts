import { format, parseISO, isToday, isTomorrow, isPast, formatDistanceToNow } from 'date-fns';

export function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '—';
  return format(parseISO(dateStr), 'MMM d, yyyy');
}

export function formatDateTime(dateStr: string): string {
  if (!dateStr) return '—';
  return format(parseISO(dateStr), 'MMM d, h:mm a');
}

export function getRelativeDate(dateStr: string): string {
  if (!dateStr) return '—';
  const date = parseISO(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  if (isPast(date)) return formatDistanceToNow(date, { addSuffix: true });
  return `in ${formatDistanceToNow(date)}`;
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'New': 'bg-blue-100 text-blue-700',
    'Contacted': 'bg-amber-100 text-amber-700',
    'Engaged': 'bg-purple-100 text-purple-700',
    'Qualified': 'bg-emerald-100 text-emerald-700',
    'Converted': 'bg-green-100 text-green-800',
    'Lost': 'bg-red-100 text-red-700',
    'Active': 'bg-green-100 text-green-700',
    'Paused': 'bg-amber-100 text-amber-700',
    'Completed': 'bg-slate-100 text-slate-600',
    'Draft': 'bg-slate-100 text-slate-500',
    'Discovery': 'bg-blue-100 text-blue-700',
    'Demo Scheduled': 'bg-indigo-100 text-indigo-700',
    'Proposal Sent': 'bg-purple-100 text-purple-700',
    'Negotiation': 'bg-amber-100 text-amber-700',
    'Closed Won': 'bg-green-100 text-green-700',
    'Closed Lost': 'bg-red-100 text-red-700',
  };
  return colors[status] || 'bg-slate-100 text-slate-600';
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    'High': 'bg-red-50 text-red-600 border-red-200',
    'Medium': 'bg-amber-50 text-amber-600 border-amber-200',
    'Low': 'bg-slate-50 text-slate-500 border-slate-200',
  };
  return colors[priority] || 'bg-slate-50 text-slate-500 border-slate-200';
}

export function getActivityIcon(type: string): string {
  const icons: Record<string, string> = {
    'Email Sent': '📧',
    'Email Opened': '👁',
    'Email Replied': '💬',
    'LinkedIn Message': '💼',
    'LinkedIn Connect': '🤝',
    'Call Made': '📞',
    'Meeting Booked': '📅',
  };
  return icons[type] || '📌';
}

export function cn(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
