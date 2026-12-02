import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { FullPageSpinner } from './ui/Spinner';

export default function ProtectedRoute({ requireOnboarding = true }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // Still checking session
  if (loading) return <FullPageSpinner message="Loading…" />;

  // Not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
