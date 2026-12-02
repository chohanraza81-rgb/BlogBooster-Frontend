// Top-bar credits indicator
import { Zap, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CreditsChip({ plan, creditsLeft, onClick }) {
  const isPro = plan === 'pro';

  if (isPro) {
    return (
      <button
        onClick={onClick}
        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium hover:bg-amber-100 transition-colors"
      >
        <Crown className="w-3.5 h-3.5" />
        Pro
      </button>
    );
  }

  const left = typeof creditsLeft === 'number' ? creditsLeft : 0;
  const low = left <= 1;

  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium transition-colors',
        low
          ? 'bg-red-50 border border-red-200 text-red-700 hover:bg-red-100'
          : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200'
      )}
    >
      <Zap className={cn('w-3.5 h-3.5', low && 'fill-current')} />
      {left} {left === 1 ? 'credit' : 'credits'} left
    </button>
  );
}
