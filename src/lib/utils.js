import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// ─── Class name combiner ────────────────────────────────────
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ─── Number formatters ──────────────────────────────────────
export function formatNumber(n) {
  if (n == null || isNaN(n)) return '0';
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toLocaleString();
}

export function formatCurrency(n, currency = 'USD') {
  if (n == null || isNaN(n)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: n < 1 ? 2 : 0,
  }).format(n);
}

export function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelative(date) {
  if (!date) return '—';
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(date);
}

// ─── Score helpers ──────────────────────────────────────────
export function scoreColor(score) {
  if (score >= 90) return { text: 'text-emerald-500', stroke: '#10B981', bg: 'bg-emerald-50' };
  if (score >= 70) return { text: 'text-emerald-500', stroke: '#10B981', bg: 'bg-emerald-50' };
  if (score >= 50) return { text: 'text-amber-500',   stroke: '#F59E0B', bg: 'bg-amber-50' };
  return               { text: 'text-red-500',    stroke: '#EF4444', bg: 'bg-red-50' };
}

export function scoreLabel(score) {
  if (score >= 90) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Fair';
  return 'Needs work';
}

// ─── Difficulty helpers (keyword difficulty) ────────────────
export function difficultyBadge(kd) {
  if (kd <= 15) return { label: 'Easy',   cls: 'badge-success' };
  if (kd <= 30) return { label: 'Medium', cls: 'badge-info' };
  if (kd <= 60) return { label: 'Hard',   cls: 'badge-pro' };
  return               { label: 'Very hard', cls: 'badge-danger' };
}

// ─── Validation ─────────────────────────────────────────────
export function isValidUrl(str) {
  try {
    const u = new URL(str);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}

// ─── CSV export ─────────────────────────────────────────────
export function exportToCSV(filename, rows, headers) {
  if (!rows || rows.length === 0) return;
  const cols = headers || Object.keys(rows[0]);
  const escape = (v) => {
    if (v == null) return '';
    const s = String(v).replace(/"/g, '""');
    return /[",\n]/.test(s) ? `"${s}"` : s;
  };
  const csv = [
    cols.map(escape).join(','),
    ...rows.map((r) => cols.map((c) => escape(r[c])).join(',')),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'export.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ─── Clipboard ──────────────────────────────────────────────
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

// ─── Sleep (for retries/delays) ─────────────────────────────
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ─── Truncate ───────────────────────────────────────────────
export function truncate(str, len = 60) {
  if (!str) return '';
  return str.length > len ? `${str.slice(0, len)}…` : str;
}
