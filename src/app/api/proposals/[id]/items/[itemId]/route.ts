import { NextRequest } from 'next/server';

import { withApiHandler, validateBody } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { removeProposalItem } from '@/core/proposals/services/remove-proposal-item';
import { ProposalItemRemoveSchema } from '@/core/proposals/types/proposal';

export const DELETE = withApiHandler(async (request: NextRequest, context) => {
  const { id, itemId } = await context.params;
  const { comment } = await validateBody(request, ProposalItemRemoveSchema);
  const proposal = await removeProposalItem(id, itemId, comment);
  return ApiResponse.success(proposal);
});
