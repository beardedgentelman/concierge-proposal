import { useQuery } from '@tanstack/react-query';

import { PROPOSAL_DETAIL_QUERY_KEY } from '@/core/proposals/hooks/query-keys';

export function useProposalDetail(id: string) {
  return useQuery({
    queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(id)],
    queryFn: async () => {
      const res = await fetch(`/api/proposals/${id}`);
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    enabled: !!id,
  });
}
