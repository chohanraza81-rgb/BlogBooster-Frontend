import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────────────────────
// EmptyState — reusable placeholder for empty results
// Exports: BOTH default AND named, so either import style works
//   import EmptyState from '@/components/EmptyState'        ✅
//   import { EmptyState } from '@/components/EmptyState'    ✅
//   import { EmptyState } from '@/components'               ✅ (barrel)
// ─────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-16 px-6',
        className
      )}
    >
      {icon && (
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="text-h3 font-semibold text-navy-900 mb-1">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-gray-500 max-w-sm mb-5">{description}</p>
      )}
      {action}
    </div>
  );
}

export default EmptyState;
