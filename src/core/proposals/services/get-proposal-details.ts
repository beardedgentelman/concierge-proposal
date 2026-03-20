import { prisma } from '@/db/prisma';

export async function getProposalDetails(id: string) {
  return prisma.proposal.findUnique({
    where: { id },
    include: {
      member: true,
      items: {
        orderBy: { sortOrder: 'asc' },
      },
      sentEmails: {
        orderBy: { sentAt: 'desc' },
      },
    },
  });
}