import { cn } from '@/lib/utils';

export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn('card', hover && 'card-hover cursor-pointer', className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div
      className={cn(
        'flex items-start justify-between gap-4 pb-4 mb-4 border-b border-gray-100',
        className
      )}
    >
      <div className="min-w-0">
        {title && <h2 className="text-h3 font-semibold text-navy-900 truncate">{title}</h2>}
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardBody({ children, className }) {
  return <div className={cn('', className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
  return (
    <div className={cn('pt-4 mt-4 border-t border-gray-100', className)}>
      {children}
    </div>
  );
}
