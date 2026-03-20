import { notFound } from 'next/navigation';

import { getProposalDetails } from '@/core/proposals/services/get-proposal-details';
import { MemberProposalView } from '@/core/proposals/components/MemberProposalView';
import { prisma } from '@/db/prisma';

export default async function MemberProposalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const proposal = await getProposalDetails(id);

  if (!proposal) {
    notFound();
  }

  const reservation = await prisma.reservation.findFirst({
    where: { memberId: proposal.memberId },
    orderBy: { checkIn: 'asc' },
  });

  const serializedProposal = JSON.parse(JSON.stringify(proposal));
  const serializedReservation = reservation ? JSON.parse(JSON.stringify(reservation)) : null;

  return (
    <MemberProposalView proposal={serializedProposal} reservation={serializedReservation} />
  );
}
