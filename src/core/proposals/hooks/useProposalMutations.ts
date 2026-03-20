import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  PROPOSALS_QUERY_KEY,
  PROPOSAL_DETAIL_QUERY_KEY,
} from '@/core/proposals/hooks/query-keys';
import { ProposalCreate, ProposalStatus } from '@/core/proposals/types/proposal';

export function useCreateProposal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ProposalCreate) => {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
    },
  });
}

export function useUpdateProposal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: ProposalCreate }) => {
      const res = await fetch(`/api/proposals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(variables.id)],
      });
    },
  });
}

export function useUpdateProposalStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ProposalStatus }) => {
      const res = await fetch(`/api/proposals/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(variables.id)],
      });
    },
  });
}

export function useRejectProposal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, comment }: { id: string; comment?: string }) => {
      const res = await fetch(`/api/proposals/${id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(variables.id)],
      });
    },
  });
}

export function useRemoveProposalItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      proposalId,
      itemId,
      comment,
    }: {
      proposalId: string;
      itemId: string;
      comment?: string;
    }) => {
      const res = await fetch(`/api/proposals/${proposalId}/items/${itemId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
      queryClient.invalidateQueries({
        queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(variables.proposalId)],
      });
    },
  });
}

export function useSendProposal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/proposals/${id}/send`, {
        method: 'POST',
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error);
      return json.data;
    },
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: [...PROPOSALS_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [...PROPOSAL_DETAIL_QUERY_KEY(id)] });
    },
  });
}
