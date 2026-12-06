import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { endpoints } from '@/lib/api';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import ErrorModals from '@/components/ErrorModals';
import FloatingChat from '@/components/FloatingChat';

const TITLES = {
  '/dashboard': 'Dashboard',
  '/tools/adsense': 'AdSense Readiness Scanner',
  '/tools/article': 'AEO Article Writer',
  '/tools/keywords': 'Keyword Finder',
  '/tools/competitor': 'Competitor Spy Pro',
  '/tools/roadmap': '6-Month Earning Roadmap',
  '/tools/repurpose': 'Traffic & Repurpose Engine',
  '/tools/monetization': 'Monetization Matchmaker',
  '/tools/pinterest': 'Pinterest Publishing Kit',
  '/settings': 'Settings',
};

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const { data: profile } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data } = await endpoints.getProfile();
      return data.profile;
    },
    staleTime: 30_000,
  });

  const isPro = profile?.plan === 'pro';
  const title = TITLES[location.pathname] || 'BlogBooster';

  const triggerUpgrade = (variant = 'generic') => {
    window.dispatchEvent(
      new CustomEvent('app:error', { detail: { code: 'PRO_REQUIRED', data: { variant } } })
    );
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar
        isPro={isPro}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          title={title}
          onMenuClick={() => setMobileOpen(true)}
          onUpgradeClick={() => triggerUpgrade('generic')}
        />
        <main className="flex-1 p-4 lg:p-8">
          <div className="container-app">
            <Outlet context={{ profile, isPro, triggerUpgrade }} />
          </div>
        </main>
      </div>
      <ErrorModals />
      <FloatingChat />
    </div>
  );
}
