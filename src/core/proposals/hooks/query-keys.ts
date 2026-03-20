export const RESERVATIONS_QUERY_KEY = ['reservations'] as const;
export const PROPOSALS_QUERY_KEY = ['proposals'] as const;
export const PROPOSAL_DETAIL_QUERY_KEY = (id: string) => ['proposals', id] as const;
