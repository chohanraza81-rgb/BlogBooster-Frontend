import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard, ShieldCheck, FileText, Search, Crown,
  Map, RefreshCw, DollarSign, Settings, Zap, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import { Image as ImageIcon } from 'lucide-react';

const MAIN = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

const TOOLS = [
  { to: '/tools/adsense',      label: 'AdSense Scanner',   icon: ShieldCheck },
  { to: '/tools/article',      label: 'Article Writer',    icon: FileText },
  { to: '/tools/keywords',     label: 'Keyword Finder',    icon: Search },
  { to: '/tools/pinterest',    label: 'Pinterest Kit',     icon: ImageIcon },  // ← NEW
  { to: '/tools/competitor',   label: 'Competitor Spy',    icon: Crown, pro: true },
  { to: '/tools/roadmap',      label: '6-Month Roadmap',   icon: Map },
  { to: '/tools/repurpose',    label: 'Repurpose Engine',  icon: RefreshCw },
  { to: '/tools/monetization', label: 'Monetization',      icon: DollarSign },
];

const ACCOUNT = [
  { to: '/settings', label: 'Settings', icon: Settings },
];

function NavGroup({ title, items, onNavigate, isPro }) {
  return (
    <div>
      <p className="nav-section">{title}</p>
      <nav className="space-y-0.5">
        {items.map((item) => {
          const locked = item.pro && !isPro;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn('nav-item', isActive && 'nav-item-active')
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              {locked && <Badge variant="pro" showStar className="text-[10px] px-1.5 py-0">Pro</Badge>}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default function Sidebar({ isPro, mobileOpen, onClose }) {
  const content = (
    <>
      {/* Brand */}
      <div className="h-16 flex items-center gap-2 px-4 border-b border-navy-800">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-navy-900 fill-current" />
          </div>
          <span className="font-bold text-white">BlogBooster</span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto md:hidden p-1.5 text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        <NavGroup title="Main" items={MAIN} onNavigate={onClose} isPro={isPro} />
        <NavGroup title="Tools" items={TOOLS} onNavigate={onClose} isPro={isPro} />
        <NavGroup title="Account" items={ACCOUNT} onNavigate={onClose} isPro={isPro} />
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-navy-800">
        <div className="rounded-lg bg-navy-800/50 p-3">
          <p className="text-xs font-medium text-white">
            {isPro ? 'Pro member' : 'Free plan'}
          </p>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {isPro ? 'Unlimited tools unlocked' : '3 credits included'}
          </p>
          {!isPro && (
            <Link
              to="/pricing"
              className="mt-2 inline-block text-xs font-medium text-emerald-400 hover:text-emerald-300"
            >
              Upgrade to Pro →
            </Link>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex flex-col w-[260px] bg-navy-900 h-screen sticky top-0 shrink-0">
        {content}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-navy-950/60 md:hidden"
            onClick={onClose}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex flex-col w-[260px] bg-navy-900 md:hidden animate-slide-in-right">
            {content}
          </aside>
        </>
      )}
    </>
  );
}
