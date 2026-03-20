import { prisma } from '@/db/prisma';
import { ProposalStatus } from '@/core/proposals/types/proposal';

export async function updateProposalStatus(id: string, status: ProposalStatus) {
  const timestamps: Record<string, Date> = {};

  if (status === 'sent') timestamps.sentAt = new Date();
  if (status === 'approved') timestamps.approvedAt = new Date();
  if (status === 'paid') timestamps.paidAt = new Date();

  return prisma.proposal.update({
    where: { id },
    data: {
      status,
      ...timestamps,
    },
    include: {
      member: true,
      items: true,
    },
  });
}