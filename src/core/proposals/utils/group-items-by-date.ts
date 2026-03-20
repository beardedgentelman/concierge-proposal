import { ProposalItemData } from '@/core/proposals/types/proposal';

export function groupItemsByDate<T extends ProposalItemData>(
  items: T[],
): [string, T[]][] {
  const groups: Record<string, T[]> = {};

  for (const item of items) {
    const key = item.date ? item.date.split('T')[0] : 'unscheduled';
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  }

  // Sort items within each day by time
  for (const key of Object.keys(groups)) {
    groups[key].sort((a, b) => {
      if (!a.time && !b.time) return 0;
      if (!a.time) return 1;
      if (!b.time) return -1;
      return a.time.localeCompare(b.time);
    });
  }

  return Object.entries(groups).sort(([a], [b]) => {
    if (a === 'unscheduled') return 1;
    if (b === 'unscheduled') return -1;
    return a.localeCompare(b);
  });
}
