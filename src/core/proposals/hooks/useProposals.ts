import { useQuery } from '@tanstack/react-query';

import { PROPOSALS_QUERY_KEY } from '@/core/proposals/hooks/query-keys';

export function useProposals(status?: string) {
  return useQuery({
    queryKey: [...PROPOSALS_QUERY_KEY, status],
    queryFn: async () => {
      const url = status ? `/api/proposals?status=${status}` : '/api/proposals';
      const res = await fetch(url);
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
  });
}
