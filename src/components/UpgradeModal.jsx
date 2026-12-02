// Global upgrade modal — triggered by:
// 1. OutOfCreditsModal (free user runs out)
// 2. ProRequiredModal (free user opens Pro-only tool)
// 3. Manual trigger from CreditsChip / Pro badges
import { Crown, Zap, Check, Sparkles } from 'lucide-react';
import Modal from './ui/Modal';
import Button from './ui/Button';

const PRO_FEATURES = [
  'Unlimited AI tools — no credit limits',
  '5 blog projects',
  'AdSense Scanner with AI fixes',
  'AEO Article Writer — no watermark',
  'Humanizer — make AI content sound human',
  'Competitor Spy Pro — steal weak keywords',
  '6-Month Roadmap with progress tracking',
  'AI Mentor chat — personalized advice',
];

export default function UpgradeModal({ open, onClose, onUpgrade, variant = 'credits' }) {
  const copy = {
    credits: {
      title: "You've used all 3 free credits",
      subtitle:
        "You've seen what BlogBooster can do. Unlock everything for just $19/month.",
    },
    pro: {
      title: 'This is a Pro feature',
      subtitle:
        'Competitor Spy Pro and the Humanizer are available on the Pro plan — $19/month.',
    },
    generic: {
      title: 'Unlock the full BlogBooster system',
      subtitle:
        'Get unlimited tools, 5 projects, and your 6-month roadmap — $19/month.',
    },
  }[variant];

  return (
    <Modal open={open} onClose={onClose} size="md" title={copy.title} subtitle={copy.subtitle}>
      <div className="space-y-5">
        {/* Plan highlight */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-600" />
              <span className="font-semibold text-navy-900">Pro Monthly</span>
            </div>
            <div className="text-right">
              <span className="text-h2 font-bold text-navy-900 tnum">$19</span>
              <span className="text-sm text-gray-500">/mo</span>
            </div>
          </div>

          <ul className="space-y-1.5">
            {PRO_FEATURES.slice(0, 5).map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-navy-700">
                <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Yearly hint */}
        <div className="rounded-lg bg-gray-50 border border-gray-200 p-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="text-xs text-gray-600">
            <strong className="text-navy-900">Yearly plan:</strong> $190/year — 2 months free (save $38).
          </p>
        </div>

        {/* CTA */}
        <div className="space-y-2">
          <Button variant="primary" className="w-full" onClick={() => onUpgrade?.('monthly')}>
            <Zap className="w-4 h-4" />
            Upgrade to Pro — $19/month
          </Button>
          <Button variant="secondary" className="w-full" onClick={() => onUpgrade?.('yearly')}>
            Get Yearly — Save $38
          </Button>
          <button
            onClick={onClose}
            className="w-full text-xs text-gray-500 hover:text-navy-900 py-1"
          >
            Maybe later
          </button>
        </div>

        <p className="text-center text-[11px] text-gray-400">
          14-day refund · Cancel anytime · No hidden fees
        </p>
      </div>
    </Modal>
  );
}
