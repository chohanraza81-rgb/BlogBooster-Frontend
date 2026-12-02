import { cn } from '@/lib/utils';

export default function StatCard({
  label,
  value,
  icon,
  trend,          // { value: '+12%', positive: true }
  footer,          // optional small text below
  accent = 'emerald', // emerald | amber | navy | red
  onClick,
}) {
  const accents = {
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    navy: 'bg-navy-800/5 text-navy-700',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'card card-pad',
        onClick && 'card-hover cursor-pointer'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-micro text-gray-500 uppercase">{label}</p>
          <p className="text-h1 font-bold text-navy-900 tnum mt-2">{value}</p>
          {trend && (
            <p
              className={cn(
                'text-xs font-medium mt-1',
                trend.positive ? 'text-emerald-600' : 'text-red-600'
              )}
            >
              {trend.value}
            </p>
          )}
        </div>
        {icon && (
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center shrink-0', accents[accent])}>
            {icon}
          </div>
        )}
      </div>
      {footer && <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">{footer}</div>}
    </div>
  );
}
