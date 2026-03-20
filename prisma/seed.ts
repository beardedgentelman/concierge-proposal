import path from 'path';

import { PrismaLibSql } from '@prisma/adapter-libsql';

import { PrismaClient } from '@/generated/prisma/client';

const dbPath = path.resolve(__dirname, '..', 'dev.db');
const adapter = new PrismaLibSql({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  const member = await prisma.member.upsert({
    where: { email: 'james.whitfield@example.com' },
    update: {},
    create: {
      firstName: 'James',
      lastName: 'Whitfield',
      email: 'james.whitfield@example.com',
      phone: '+1 (555) 234-5678',
    },
  });

  console.log('Seeded member:', member.firstName, member.lastName);

  const existingReservation = await prisma.reservation.findFirst({
    where: { memberId: member.id },
  });

  if (!existingReservation) {
    const reservation = await prisma.reservation.create({
      data: {
        memberId: member.id,
        destination: 'Punta Mita, Mexico',
        propertyName: 'Villa Punta Mita',
        checkIn: new Date('2026-03-15'),
        checkOut: new Date('2026-03-22'),
        guests: 2,
      },
    });
    console.log('Seeded reservation:', reservation.propertyName);
  } else {
    console.log('Reservation already exists, skipping');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
