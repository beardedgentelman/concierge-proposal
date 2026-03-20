import { prisma } from '@/db/prisma';
import { ProposalCreate } from '@/core/proposals/types/proposal';

export async function updateProposal(id: string, data: ProposalCreate) {
  const existing = await prisma.proposal.findUnique({ where: { id } });

  if (!existing) {
    throw new Error('Proposal not found');
  }

  if (existing.status !== 'draft') {
    throw new Error('Only draft proposals can be edited');
  }

  const totalPrice = data.items.reduce((sum, item) => sum + item.estimatedPrice, 0);

  await prisma.proposalItem.deleteMany({ where: { proposalId: id } });

  return prisma.proposal.update({
    where: { id },
    data: {
      title: data.title,
      notes: data.notes,
      totalPrice,
      items: {
        create: data.items.map((item, index) => ({
          category: item.category,
          subcategory: item.subcategory,
          title: item.title,
          description: item.description,
          date: item.date ? new Date(item.date) : null,
          time: item.time,
          estimatedPrice: item.estimatedPrice,
          sortOrder: index,
        })),
      },
    },
    include: {
      member: true,
      items: { orderBy: { sortOrder: 'asc' } },
    },
  });
}
