import { NextRequest } from 'next/server';

import { withApiHandler, validateBody } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { getProposalDetails } from '@/core/proposals/services/get-proposal-details';
import { updateProposalStatus } from '@/core/proposals/services/update-proposal-status';
import { updateProposal } from '@/core/proposals/services/update-proposal';
import { ProposalUpdateStatusSchema, ProposalCreateSchema } from '@/core/proposals/types/proposal';

export const GET = withApiHandler(async (_request, context) => {
  const { id } = await context.params;
  const proposal = await getProposalDetails(id);

  if (!proposal) {
    return ApiResponse.error('Proposal not found', 404);
  }

  return ApiResponse.success(proposal);
});

export const PUT = withApiHandler(async (request: NextRequest, context) => {
  const { id } = await context.params;
  const data = await validateBody(request, ProposalCreateSchema);
  const proposal = await updateProposal(id, data);
  return ApiResponse.success(proposal);
});

export const PATCH = withApiHandler(async (request: NextRequest, context) => {
  const { id } = await context.params;
  const { status } = await validateBody(request, ProposalUpdateStatusSchema);
  const proposal = await updateProposalStatus(id, status);
  return ApiResponse.success(proposal);
});
