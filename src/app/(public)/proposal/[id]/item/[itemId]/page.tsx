import { notFound } from 'next/navigation';

import { prisma } from '@/db/prisma';
import { MemberItemDetailView } from '@/core/proposals/components/MemberItemDetailView';

export const revalidate = 60;

export default async function MemberItemDetailPage({
  params,
}: {
  params: Promise<{ id: string; itemId: string }>;
}) {
  const { id, itemId } = await params;

  const item = await prisma.proposalItem.findUnique({
    where: { id: itemId },
    include: {
      proposal: {
        include: { member: true },
      },
    },
  });

  if (!item || item.proposal.id !== id) {
    notFound();
  }

  const reservation = await prisma.reservation.findFirst({
    where: { memberId: item.proposal.memberId },
    orderBy: { checkIn: 'asc' },
  });

  const serializedItem = JSON.parse(JSON.stringify(item));
  const serializedReservation = reservation ? JSON.parse(JSON.stringify(reservation)) : null;
  const proposalStatus = item.proposal.status;

  return (
    <MemberItemDetailView
      item={serializedItem}
      reservation={serializedReservation}
      proposalStatus={proposalStatus}
    />
  );
}
