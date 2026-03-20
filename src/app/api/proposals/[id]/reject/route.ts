import { NextRequest } from 'next/server';

import { withApiHandler, validateBody } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { rejectProposal } from '@/core/proposals/services/reject-proposal';
import { ProposalRejectSchema } from '@/core/proposals/types/proposal';

export const POST = withApiHandler(async (request: NextRequest, context) => {
  const { id } = await context.params;
  const { comment } = await validateBody(request, ProposalRejectSchema);
  const proposal = await rejectProposal(id, comment);
  return ApiResponse.success(proposal);
});
