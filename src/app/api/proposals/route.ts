import { NextRequest } from 'next/server';

import { withApiHandler, validateBody } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { getProposals } from '@/core/proposals/services/get-proposals';
import { createProposal } from '@/core/proposals/services/create-proposal';
import { ProposalCreateSchema } from '@/core/proposals/types/proposal';

export const GET = withApiHandler(async (request: NextRequest) => {
  const status = new URL(request.url).searchParams.get('status') ?? undefined;
  const proposals = await getProposals(status);
  return ApiResponse.success(proposals);
});

export const POST = withApiHandler(async (request: NextRequest) => {
  const data = await validateBody(request, ProposalCreateSchema);
  const proposal = await createProposal(data);
  return ApiResponse.success(proposal, 201);
});
