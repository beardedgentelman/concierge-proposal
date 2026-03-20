import { prisma } from '@/db/prisma';

export async function getProposals(status?: string) {
  return prisma.proposal.findMany({
    where: status ? { status } : undefined,
    include: {
      member: true,
      items: true,
    },
    orderBy: { createdAt: 'desc' },
  });
}