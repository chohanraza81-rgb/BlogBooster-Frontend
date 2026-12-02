// Wraps protected routes that require onboarding to be completed.
// If not completed, redirects to /onboarding.
// Use this around <Dashboard /> and tool pages, NOT around /onboarding itself.

import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { endpoints } from '@/lib/api';
import { FullPageSpinner } from './ui/Spinner';

export default function OnboardingGuard() {
  const [state, setState] = useState({ loading: true, completed: false, error: false });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await endpoints.getProfile();
        setState({
          loading: false,
          completed: !!data?.profile?.onboardingCompleted,
          error: false,
        });
      } catch {
        // On error, allow through (backend will gate other actions)
        setState({ loading: false, completed: true, error: true });
      }
    })();
  }, []);

  if (state.loading) return <FullPageSpinner message="Loading workspace…" />;
  if (!state.completed) return <Navigate to="/onboarding" replace />;
  return <Outlet />;
}
