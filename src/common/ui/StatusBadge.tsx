import { Badge } from '@/common/ui/Badge';
import { cn } from '@/util/cn';

const statusStyles: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700',
  sent: 'bg-blue-100 text-blue-700',
  approved: 'bg-green-100 text-green-700',
  paid: 'bg-orange-100 text-orange-700',
  rejected: 'bg-red-100 text-red-700',
};

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge className={cn(statusStyles[status] ?? 'bg-gray-100 text-gray-700')}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
}
