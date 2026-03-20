import { prisma } from '@/db/prisma';
import { ProposalCreate } from '@/core/proposals/types/proposal';

export async function createProposal(data: ProposalCreate) {
  const totalPrice = data.items.reduce((sum, item) => sum + item.estimatedPrice, 0);

  return prisma.proposal.create({
    data: {
      memberId: data.memberId,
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
      items: true,
    },
  });
}