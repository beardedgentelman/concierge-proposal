import { cn } from '@/util/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-xl bg-white shadow-sm border border-gray-100 p-6', className)}>
      {children}
    </div>
  );
}
