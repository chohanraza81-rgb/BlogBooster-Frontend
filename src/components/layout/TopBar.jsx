import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, User, Settings as SettingsIcon } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { endpoints } from '@/lib/api';
import { cn } from '@/lib/utils';
import CreditsChip from '@/components/CreditsChip';

export default function TopBar({ title, onMenuClick, onUpgradeClick }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const { data } = useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data } = await endpoints.getProfile();
      return data.profile;
    },
    staleTime: 30_000,
  });

  useEffect(() => {
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login', { replace: true });
  };

  const initials = (data?.fullName || data?.email || 'U')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center gap-3 px-4 lg:px-6 sticky top-0 z-30">
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 -ml-2 rounded-lg hover:bg-gray-100"
      >
        <Menu className="w-5 h-5 text-navy-700" />
      </button>

      <h1 className="text-h3 font-semibold text-navy-900 truncate flex-1">
        {title || 'Dashboard'}
      </h1>

      <CreditsChip
        plan={data?.plan}
        creditsLeft={data?.creditsLeft}
        onClick={onUpgradeClick}
      />

      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-navy-900 text-emerald-500 font-semibold text-xs flex items-center justify-center hover:opacity-90"
        >
          {initials}
        </button>
        {open && (
          <div className="absolute right-0 top-11 w-56 bg-white border border-gray-200 rounded-xl shadow-lg p-1.5 z-40">
            <div className="px-3 py-2 border-b border-gray-100 mb-1">
              <p className="text-sm font-medium text-navy-900 truncate">{data?.fullName || 'User'}</p>
              <p className="text-xs text-gray-500 truncate">{data?.email}</p>
            </div>
            <button
              onClick={() => { setOpen(false); navigate('/settings'); }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-gray-100 text-navy-700"
            >
              <SettingsIcon className="w-4 h-4" /> Settings
            </button>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-red-600"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
