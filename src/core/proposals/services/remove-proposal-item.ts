import { prisma } from '@/db/prisma';

export async function removeProposalItem(proposalId: string, itemId: string, comment?: string) {
  const item = await prisma.proposalItem.findUnique({
    where: { id: itemId },
    include: { proposal: true },
  });

  if (!item || item.proposalId !== proposalId) {
    throw new Error('Item not found');
  }

  if (item.proposal.status !== 'sent' && item.proposal.status !== 'approved') {
    throw new Error('Items can only be removed from sent or approved proposals');
  }

  await prisma.proposalItem.update({
    where: { id: itemId },
    data: {
      removedByMember: true,
      memberComment: comment || null,
    },
  });

  const activeItems = await prisma.proposalItem.findMany({
    where: { proposalId, removedByMember: false },
  });
  const newTotal = activeItems.reduce((sum, i) => sum + i.estimatedPrice, 0);

  await prisma.proposal.update({
    where: { id: proposalId },
    data: { totalPrice: newTotal },
  });

  return prisma.proposal.findUnique({
    where: { id: proposalId },
    include: {
      member: true,
      items: { orderBy: { sortOrder: 'asc' } },
    },
  });
}
