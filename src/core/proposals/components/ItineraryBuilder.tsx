'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { Eye } from 'lucide-react';

import { Button } from '@/common/ui/Button';
import { LoadingSpinner } from '@/common/ui/LoadingSpinner';
import { Input } from '@/common/ui/Input';
import { Textarea } from '@/common/ui/Textarea';
import { Card } from '@/common/ui/Card';
import { useReservations } from '@/core/reservations/hooks/useReservations';
import { useItineraryBuilderStore } from '@/core/proposals/hooks/useItineraryBuilderStore';
import {
  useCreateProposal,
  useUpdateProposal,
  useSendProposal,
} from '@/core/proposals/hooks/useProposalMutations';
import { useProposalDetail } from '@/core/proposals/hooks/useProposalDetail';
import { TripInfoHeader } from '@/core/proposals/components/TripInfoHeader';
import { ProposalItemForm } from '@/core/proposals/components/ProposalItemForm';
import { ProposalItemList } from '@/core/proposals/components/ProposalItemList';
import { ProposalPreviewModal } from '@/core/proposals/components/ProposalPreviewModal';

interface ItineraryBuilderProps {
  proposalId?: string;
}

export function ItineraryBuilder({ proposalId }: ItineraryBuilderProps) {
  const router = useRouter();
  const isEditMode = !!proposalId;
  const { data: reservations, isLoading: loadingReservations } = useReservations();
  const { data: existingProposal, isLoading: loadingProposal } = useProposalDetail(
    proposalId ?? '',
  );
  const createProposal = useCreateProposal();
  const updateProposal = useUpdateProposal();
  const sendProposal = useSendProposal();
  const loadedRef = useRef(false);

  const {
    selectedMemberId,
    title,
    notes,
    items,
    setReservation,
    setTitle,
    setNotes,
    loadProposal,
    reset,
  } = useItineraryBuilderStore();

  const [showPreview, setShowPreview] = useState(false);

  const reservation = reservations?.[0];

  useEffect(() => {
    if (isEditMode && existingProposal && !loadedRef.current) {
      loadedRef.current = true;
      loadProposal({
        title: existingProposal.title,
        notes: existingProposal.notes || '',
        items: existingProposal.items.map(
          (item: {
            id: string;
            category: string;
            subcategory: string;
            title: string;
            description: string | null;
            date: string | null;
            time: string | null;
            estimatedPrice: number;
          }) => ({
            id: item.id,
            category: item.category,
            subcategory: item.subcategory,
            title: item.title,
            description: item.description || '',
            date: item.date ? item.date.split('T')[0] : '',
            time: item.time || '',
            estimatedPrice: item.estimatedPrice,
          }),
        ),
      });
    }
  }, [isEditMode, existingProposal, loadProposal]);

  const checkIn = useItineraryBuilderStore((s) => s.checkIn);

  useEffect(() => {
    if (reservation && (!selectedMemberId || !checkIn)) {
      setReservation(reservation.id, reservation.memberId, reservation.checkIn, reservation.checkOut);
    }
  }, [reservation, selectedMemberId, checkIn, setReservation]);

  const handleSubmit = async (send: boolean) => {
    if (!reservation || !items.length) return;

    const payload = {
      memberId: reservation.memberId,
      title:
        title ||
        `Itinerary for ${reservation.member.firstName} ${reservation.member.lastName}`,
      notes: notes || undefined,
      items,
    };

    let resultId: string;
    if (isEditMode && proposalId) {
      await updateProposal.mutateAsync({ id: proposalId, data: payload });
      resultId = proposalId;
    } else {
      const proposal = await createProposal.mutateAsync(payload);
      resultId = proposal.id;
    }

    if (send) {
      await sendProposal.mutateAsync(resultId);
    }

    reset();
    setShowPreview(false);
    router.push(`/dashboard/proposals/${resultId}`);
  };

  const handleSaveDraft = () => handleSubmit(false);
  const handleSend = () => handleSubmit(true);

  if (loadingReservations || (isEditMode && loadingProposal)) {
    return <LoadingSpinner />;
  }

  if (!reservation) {
    return <p className="text-gray-500">No upcoming reservations found.</p>;
  }

  if (isEditMode && existingProposal && existingProposal.status !== 'draft') {
    return <p className="text-gray-500">Only draft proposals can be edited.</p>;
  }

  const isSaving = createProposal.isPending || updateProposal.isPending;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          {isEditMode ? 'Edit Proposal' : 'New Proposal'}
        </h1>
        {items.length > 0 && (
          <Button onClick={() => setShowPreview(true)} size="sm">
            <Eye className="h-4 w-4" />
            <span className="hidden sm:inline">Preview & Send</span>
            <span className="sm:hidden">Preview</span>
          </Button>
        )}
      </div>

      <TripInfoHeader reservation={reservation} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <Card>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Proposal Details</h3>
            <div className="space-y-3">
              <Input
                id="proposal-title"
                label="Proposal Title"
                placeholder={`Itinerary for ${reservation.member.firstName}`}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <Textarea
                id="proposal-notes"
                label="Notes for Member"
                placeholder="Add a personal message..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </Card>
          <ProposalItemForm />
        </div>

        <div className="lg:col-span-2">
          <ProposalItemList />
        </div>
      </div>

      <ProposalPreviewModal
        open={showPreview}
        onClose={() => setShowPreview(false)}
        title={title || `Itinerary for ${reservation.member.firstName} ${reservation.member.lastName}`}
        notes={notes}
        items={items}
        memberName={`${reservation.member.firstName} ${reservation.member.lastName}`}
        destination={`${reservation.propertyName}, ${reservation.destination}`}
        dates={`${format(new Date(reservation.checkIn), 'MMM d')} – ${format(new Date(reservation.checkOut), 'MMM d, yyyy')}`}
        onSend={handleSend}
        onSaveDraft={handleSaveDraft}
        sending={sendProposal.isPending}
        saving={isSaving}
      />
    </div>
  );
}
