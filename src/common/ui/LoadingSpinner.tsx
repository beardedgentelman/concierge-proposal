import { cn } from '@/util/cn';

const sizes = {
  sm: 'h-5 w-5 border-2',
  md: 'h-8 w-8 border-4',
  lg: 'h-12 w-12 border-4',
};

interface LoadingSpinnerProps {
  size?: keyof typeof sizes;
  className?: string;
}

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  return (
    <div className={cn('flex justify-center py-12', className)}>
      <div
        className={cn('animate-spin rounded-full border-orange-500 border-t-transparent', sizes[size])}
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
