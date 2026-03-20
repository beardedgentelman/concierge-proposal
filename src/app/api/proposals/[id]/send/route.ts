import { withApiHandler } from '@/util/api-handler';
import { ApiResponse } from '@/util/api-response';
import { sendProposal } from '@/core/proposals/services/send-proposal';

export const POST = withApiHandler(async (_request, context) => {
  const { id } = await context.params;
  const proposal = await sendProposal(id);
  return ApiResponse.success(proposal);
});
