import { prisma } from '@/db/prisma';

export async function getReservations() {
  return prisma.reservation.findMany({
    include: {
      member: true,
    },
    orderBy: { checkIn: 'asc' },
  });
}