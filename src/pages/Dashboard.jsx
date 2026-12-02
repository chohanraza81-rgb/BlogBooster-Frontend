import { useQuery } from '@tanstack/react-query';
import { Link, useOutletContext } from 'react-router-dom';
import {
  FileText, ShieldCheck, Map, Zap, ArrowRight, Trophy,
  ShieldCheck as AdIcon, Search, Crown, RefreshCw, DollarSign,
  Sparkles,
} from 'lucide-react';
import { endpoints } from '@/lib/api';
import { formatRelative } from '@/lib/utils';
import StatCard from '@/components/StatCard';
import ProgressRing from '@/components/ProgressRing';
import ScoreCircle from '@/components/ScoreCircle';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import { Spinner } from '@/components/Spinner';

const QUICK_ACTIONS = [
  { to: '/tools/adsense',      label: 'Scan for AdSense',    icon: ShieldCheck,  tone: 'emerald' },
  { to: '/tools/article',      label: 'Write an article',    icon: FileText,     tone: 'emerald' },
  { to: '/tools/keywords',     label: 'Find keywords',       icon: Search,       tone: 'navy' },
  { to: '/tools/competitor',   label: 'Spy on competitor',   icon: Crown,        tone: 'amber', pro: true },
  { to: '/tools/roadmap',      label: 'Open roadmap',        icon: Map,          tone: 'emerald' },
  { to: '/tools/repurpose',    label: 'Repurpose content',   icon: RefreshCw,    tone: 'navy' },
  { to: '/tools/monetization', label: 'Plan monetization',   icon: DollarSign,   tone: 'amber' },
];

export default function Dashboard() {
  const { profile } = useOutletContext();

  const { data, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const { data } = await endpoints.dashboard();
      return data;
    },
    refetchInterval: 60_000,
  });

  if (isLoading) return <div className="py-20 flex justify-center"><Spinner size="lg" /></div>;

  const stats = data?.stats || {};
  const milestones = data?.milestones || [];
  const roadmap = stats.roadmap || { tasksDone: 0, tasksTotal: 0 };
  const isPro = profile?.plan === 'pro';

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-xl bg-navy-900 p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_-20%,rgba(16,185,129,0.18),transparent_50%)]" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-h2 font-bold">
              Welcome back, {profile?.fullName?.split(' ')[0] || 'friend'} 👋
            </h2>
            <p className="mt-1 text-sm text-gray-300 max-w-lg">
              {isPro
                ? 'You have unlimited access. Keep the momentum going — your next article is one click away.'
                : `You have ${profile?.creditsLeft ?? 0} credits left. Upgrade for unlimited access — $19/month.`}
            </p>
          </div>
          {!isPro && (
            <Link to="/pricing">
              <Button variant="pro" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Upgrade to Pro
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Stat grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Articles"
          value={stats.articlesCount || 0}
          icon={<FileText className="w-5 h-5" />}
          accent="emerald"
          footer="Total generated"
        />
        <StatCard
          label="Projects"
          value={stats.projectsCount || 0}
          icon={<Map className="w-5 h-5" />}
          accent="navy"
          footer={isPro ? '5 project limit' : '1 project (Free)'}
        />
        <StatCard
          label="AdSense Score"
          value={stats.adsenseScore || '—'}
          icon={<AdIcon className="w-5 h-5" />}
          accent="emerald"
          footer={
            stats.adsenseLastScan
              ? `Last scan ${formatRelative(stats.adsenseLastScan)}`
              : 'No scan yet'
          }
        />
        <StatCard
          label="Credits"
          value={isPro ? '∞' : profile?.creditsLeft ?? 0}
          icon={<Zap className="w-5 h-5" />}
          accent="amber"
          footer={isPro ? 'Unlimited' : 'One-time total'}
        />
      </div>

      {/* 2-col: Roadmap progress + Milestones */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Roadmap progress */}
        <div className="card card-pad">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-h3 font-semibold text-navy-900">6-Month Roadmap</h3>
              <p className="text-xs text-gray-500 mt-0.5">Your progress so far</p>
            </div>
            <Link to="/tools/roadmap">
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                View
              </Button>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <ProgressRing
              value={roadmap.tasksDone}
              total={roadmap.tasksTotal || 30}
              size={100}
              label="tasks done"
            />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Completed</span>
                <span className="font-semibold text-navy-900 tnum">{roadmap.tasksDone}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Remaining</span>
                <span className="font-semibold text-navy-900 tnum">
                  {Math.max(0, (roadmap.tasksTotal || 0) - roadmap.tasksDone)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Progress</span>
                <span className="font-semibold text-emerald-600 tnum">
                  {roadmap.tasksTotal ? Math.round((roadmap.tasksDone / roadmap.tasksTotal) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="card card-pad">
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-amber-500" />
            <h3 className="text-h3 font-semibold text-navy-900">Recent Milestones</h3>
          </div>
          {milestones.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">
              Publish your first article to unlock your first milestone.
            </p>
          ) : (
            <ul className="space-y-2">
              {milestones.map((m) => (
                <li key={m.id} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50">
                  <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-navy-900 truncate">{m.milestone_label}</p>
                    <p className="text-xs text-gray-500">{formatRelative(m.achieved_at)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-h3 font-semibold text-navy-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map((a) => {
            const locked = a.pro && !isPro;
            return (
              <Link
                key={a.to}
                to={a.to}
                className="card p-4 hover:shadow-md transition-shadow relative group"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-2 ${
                  a.tone === 'amber' ? 'bg-amber-50 text-amber-600' :
                  a.tone === 'navy' ? 'bg-navy-800/5 text-navy-700' :
                  'bg-emerald-50 text-emerald-600'
                }`}>
                  <a.icon className="w-4 h-4" />
                </div>
                <p className="text-sm font-medium text-navy-900 pr-8">{a.label}</p>
                <ArrowRight className="w-4 h-4 text-gray-400 absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                {locked && <Badge variant="pro" showStar className="absolute top-3 right-3 text-[10px] px-1.5 py-0">Pro</Badge>}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
