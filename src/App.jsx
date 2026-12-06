import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import OnboardingGuard from '@/components/OnboardingGuard';
import AppShell from '@/components/layout/AppShell';

// Public pages
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Signup from '@/pages/Signup';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import VerifyEmail from '@/pages/VerifyEmail';
import Legal from '@/pages/Legal';
import NotFound from '@/pages/NotFound';

// Auth-gated pages
import Onboarding from '@/pages/Onboarding';
import Dashboard from '@/pages/Dashboard';
import Settings from '@/pages/Settings';

// Tools
import AdSenseScanner from '@/pages/tools/AdSenseScanner';
import ArticleWriter from '@/pages/tools/ArticleWriter';
import KeywordFinder from '@/pages/tools/KeywordFinder';
import CompetitorSpy from '@/pages/tools/CompetitorSpy';
import Roadmap from '@/pages/tools/Roadmap';
import RepurposeEngine from '@/pages/tools/RepurposeEngine';
import MonetizationMatchmaker from '@/pages/tools/MonetizationMatchmaker';
import PinterestKit from '@/pages/tools/PinterestKit';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* ─── Public ─────────────────────────────── */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/legal/:type" element={<Legal />} />

            {/* ─── Auth required, onboarding NOT required ── */}
            <Route element={<ProtectedRoute />}>
              <Route path="/onboarding" element={<Onboarding />} />
            </Route>

            {/* ─── Auth + onboarding required → AppShell ── */}
            <Route element={<ProtectedRoute />}>
              <Route element={<OnboardingGuard />}>
                <Route element={<AppShell />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/tools/adsense" element={<AdSenseScanner />} />
                  <Route path="/tools/article" element={<ArticleWriter />} />
                  <Route path="/tools/keywords" element={<KeywordFinder />} />
                  <Route path="/tools/competitor" element={<CompetitorSpy />} />
                  <Route path="/tools/roadmap" element={<Roadmap />} />
                  <Route path="/tools/repurpose" element={<RepurposeEngine />} />
                  <Route path="/tools/monetization" element={<MonetizationMatchmaker />} />
                  <Route path="/tools/pinterest" element={<PinterestKit />} />
                  <Route path="/settings" element={<Settings />} />
                </Route>
              </Route>
            </Route>

            {/* ─── Redirects & 404 ────────────────────── */}
            <Route path="/app" element={<Navigate to="/dashboard" replace />} />
            <Route path="/pricing" element={<Navigate to="/#pricing" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          {/* Global toasts */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#FFFFFF',
                color: '#0F172A',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                boxShadow: '0 4px 12px -2px rgba(15, 23, 42, 0.08)',
                fontSize: '14px',
                padding: '12px 16px',
              },
              success: { iconTheme: { primary: '#10B981', secondary: '#FFFFFF' } },
              error:   { iconTheme: { primary: '#EF4444', secondary: '#FFFFFF' } },
            }}
          />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
