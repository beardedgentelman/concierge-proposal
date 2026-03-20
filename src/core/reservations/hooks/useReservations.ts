import { useQuery } from '@tanstack/react-query';

import { RESERVATIONS_QUERY_KEY } from '@/core/proposals/hooks/query-keys';

export function useReservations() {
  return useQuery({
    queryKey: [...RESERVATIONS_QUERY_KEY],
    queryFn: async () => {
      const res = await fetch('/api/reservations');
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
  });
}
