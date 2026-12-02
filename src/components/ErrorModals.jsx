// Combines three related modals with shared mounting.
// Mount once in App.jsx: <ErrorModals />
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, Zap } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import UpgradeModal from './UpgradeModal';
import { api } from '@/lib/api';

export default function ErrorModals() {
  const navigate = useNavigate();
  const [state, setState] = useState({
    upgrade: { open: false, variant: 'generic' },
    rateLimited: { open: false, retryAfter: 60 },
  });

  // Listen for global error events dispatched by api.js
  useEffect(() => {
    const handler = (e) => {
      const { code, data } = e.detail || {};
      if (code === 'OUT_OF_CREDITS') {
        setState((s) => ({ ...s, upgrade: { open: true, variant: 'credits' } }));
      } else if (code === 'PRO_REQUIRED') {
        setState((s) => ({ ...s, upgrade: { open: true, variant: 'pro' } }));
      } else if (code === 'RATE_LIMITED') {
        setState((s) => ({
          ...s,
          rateLimited: { open: true, retryAfter: data?.retryAfter || 60 },
        }));
      }
    };
    window.addEventListener('app:error', handler);
    return () => window.removeEventListener('app:error', handler);
  }, []);

  // Kick off Lemon checkout
  const handleUpgrade = async (cycle) => {
    try {
      const { data } = await api.post('/lemon/checkout', { cycle });
      if (data?.url) window.location.href = data.url;
    } catch (err) {
      console.error('Checkout error', err);
    }
  };

  return (
    <>
      <UpgradeModal
        open={state.upgrade.open}
        variant={state.upgrade.variant}
        onClose={() => setState((s) => ({ ...s, upgrade: { open: false, variant: 'generic' } }))}
        onUpgrade={handleUpgrade}
      />

      <Modal
        open={state.rateLimited.open}
        onClose={() => setState((s) => ({ ...s, rateLimited: { open: false } }))}
        size="sm"
        title="Please slow down"
        subtitle="You're moving fast! Take a short break or upgrade for priority access."
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-lg bg-amber-50 border border-amber-200 p-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-xs text-amber-800">
              Retry in about <strong>{state.rateLimited.retryAfter}s</strong>. Pro users get priority.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setState((s) => ({ ...s, rateLimited: { open: false } }))}
            >
              Got it
            </Button>
            <Button
              variant="pro"
              className="flex-1"
              onClick={() => {
                setState((s) => ({
                  ...s,
                  rateLimited: { open: false },
                  upgrade: { open: true, variant: 'generic' },
                }));
              }}
            >
              <Zap className="w-4 h-4" />
              Upgrade
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
