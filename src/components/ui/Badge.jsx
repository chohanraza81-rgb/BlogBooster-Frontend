import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const VARIANTS = {
  success: 'badge-success',
  pro: 'badge-pro',
  info: 'badge-info',
  danger: 'badge-danger',
  neutral: 'badge-neutral',
};

export default function Badge({
  children,
  variant = 'neutral',
  showStar = false,
  className,
}) {
  return (
    <span className={cn(VARIANTS[variant], className)}>
      {showStar && <Star className="w-3 h-3 fill-current" />}
      {children}
    </span>
  );
}
