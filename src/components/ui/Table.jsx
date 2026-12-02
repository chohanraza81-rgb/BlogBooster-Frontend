import { cn } from '@/lib/utils';

export default function Table({ children, className }) {
  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <table className={cn('table', className)}>{children}</table>
    </div>
  );
}

export function THead({ children }) {
  return <thead>{children}</thead>;
}

export function TBody({ children }) {
  return <tbody>{children}</tbody>;
}

export function TR({ children, className }) {
  return <tr className={className}>{children}</tr>;
}

export function TH({ children, className, align = 'left' }) {
  return (
    <th className={cn(`text-${align}`, className)}>{children}</th>
  );
}

export function TD({ children, className, align = 'left' }) {
  return (
    <td className={cn(`text-${align}`, className)}>{children}</td>
  );
}
