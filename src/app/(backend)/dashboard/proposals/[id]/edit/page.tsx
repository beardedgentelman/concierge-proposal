import { ItineraryBuilder } from '@/core/proposals/components/ItineraryBuilder';

export default async function EditProposalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="p-8">
      <ItineraryBuilder proposalId={id} />
    </div>
  );
}
