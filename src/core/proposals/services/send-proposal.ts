import { prisma } from '@/db/prisma';

export async function sendProposal(id: string) {
  const proposal = await prisma.proposal.findUnique({
    where: { id },
    include: { member: true, items: true },
  });

  if (!proposal) throw new Error('Proposal not found');
  if (proposal.status !== 'draft') throw new Error('Only draft proposals can be sent');

  const itemsSummary = proposal.items
    .map((item) => `- ${item.title} (${item.category}): $${item.estimatedPrice}`)
    .join('\n');

  const bodyPreview = `Dear ${proposal.member.firstName},\n\nYour personalized itinerary "${proposal.title}" is ready for review.\n\n${itemsSummary}\n\nTotal: $${proposal.totalPrice}\n\nView your proposal: /proposal/${proposal.id}`;

  console.log('--- SIMULATED EMAIL ---');
  console.log(`To: ${proposal.member.email}`);
  console.log(`Subject: Your Itinerary Proposal: ${proposal.title}`);
  console.log(bodyPreview);
  console.log('--- END EMAIL ---');

  const [updatedProposal] = await Promise.all([
    prisma.proposal.update({
      where: { id },
      data: { status: 'sent', sentAt: new Date() },
      include: { member: true, items: true },
    }),
    prisma.sentEmail.create({
      data: {
        proposalId: id,
        toEmail: proposal.member.email,
        subject: `Your Itinerary Proposal: ${proposal.title}`,
        body: bodyPreview,
      },
    }),
  ]);

  return updatedProposal;
}
