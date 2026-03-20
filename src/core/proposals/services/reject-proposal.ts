import { prisma } from '@/db/prisma';

export async function rejectProposal(id: string, comment?: string) {
  const proposal = await prisma.proposal.findUnique({ where: { id } });

  if (!proposal) {
    throw new Error('Proposal not found');
  }

  if (proposal.status !== 'sent' && proposal.status !== 'approved') {
    throw new Error('Only sent or approved proposals can be rejected');
  }

  return prisma.proposal.update({
    where: { id },
    data: {
      status: 'rejected',
      rejectionComment: comment || null,
      rejectedAt: new Date(),
    },
    include: {
      member: true,
      items: true,
    },
  });
}
