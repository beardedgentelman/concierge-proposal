'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Check, CreditCard, MapPin, Calendar, X, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/common/ui/Button';
import { ConfirmActionModal } from '@/common/ui/ConfirmActionModal';
import { formatPrice } from '@/util/format-price';
import {
  useUpdateProposalStatus,
  useRejectProposal,
  useRemoveProposalItem,
} from '@/core/proposals/hooks/useProposalMutations';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_IMAGES,
  ProposalCategory,
  ProposalItemData,
} from '@/core/proposals/types/proposal';
import { groupItemsByDate } from '@/core/proposals/utils/group-items-by-date';
import { MemberConfirmation } from '@/core/proposals/components/MemberConfirmation';
import { MemberRejection } from '@/core/proposals/components/MemberRejection';
import { cn } from '@/util/cn';

interface MemberProposalItem extends ProposalItemData {
  removedByMember?: boolean;
}

interface MemberProposalViewProps {
  proposal: {
    id: string;
    title: string;
    status: string;
    notes: string | null;
    totalPrice: number;
    createdAt: string;
    member: {
      firstName: string;
      lastName: string;
    };
    items: MemberProposalItem[];
  };
  reservation: {
    destination: string;
    propertyName: string;
    checkIn: string;
    checkOut: string;
  } | null;
}

export function MemberProposalView({ proposal, reservation }: MemberProposalViewProps) {
  const updateStatus = useUpdateProposalStatus();
  const rejectProposal = useRejectProposal();
  const removeItem = useRemoveProposalItem();
  const [currentStatus, setCurrentStatus] = useState(proposal.status);
  const [activeItems, setActiveItems] = useState(
    proposal.items.filter((i) => !i.removedByMember),
  );
  const [totalPrice, setTotalPrice] = useState(proposal.totalPrice);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState<string | null>(null);
  const [rejectComment, setRejectComment] = useState('');

  const handleApprove = async () => {
    await updateStatus.mutateAsync({ id: proposal.id, status: 'approved' });
    setCurrentStatus('approved');
  };

  const handlePay = async () => {
    await updateStatus.mutateAsync({ id: proposal.id, status: 'paid' });
    setCurrentStatus('paid');
  };

  const handleReject = async (comment?: string) => {
    await rejectProposal.mutateAsync({ id: proposal.id, comment });
    setRejectComment(comment || '');
    setCurrentStatus('rejected');
    setShowRejectModal(false);
  };

  const handleRemoveItem = async (comment?: string) => {
    if (!itemToRemove) return;
    const result = await removeItem.mutateAsync({
      proposalId: proposal.id,
      itemId: itemToRemove,
      comment,
    });
    setActiveItems((prev) => prev.filter((i) => i.id !== itemToRemove));
    setTotalPrice(result.totalPrice);
    setItemToRemove(null);
  };

  if (currentStatus === 'paid') {
    return <MemberConfirmation proposal={proposal} reservation={reservation} />;
  }

  if (currentStatus === 'rejected') {
    return <MemberRejection proposal={proposal} comment={rejectComment} />;
  }

  const itemsByDate = groupItemsByDate(activeItems);
  const canModify = currentStatus === 'sent';

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-linear-to-br from-orange-500 via-amber-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-12 sm:pb-16">
          <div className="flex justify-center mb-6 sm:mb-8">
            <Image
              src="/logo.png"
              alt="Exclusive Resorts"
              width={160}
              height={40}
              loading="eager"
              className="brightness-0 invert"
              style={{ width: 140, height: 'auto' }}
            />
          </div>
          <p className="text-orange-100 text-xs sm:text-sm font-medium uppercase tracking-wider mb-2">
            Your Curated Itinerary
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4">{proposal.title}</h1>
          {reservation && (
            <div className="flex flex-wrap gap-3 sm:gap-6 text-orange-50 text-sm">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                {reservation.propertyName}, {reservation.destination}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                <time dateTime={reservation.checkIn}>
                  {format(new Date(reservation.checkIn), 'MMMM d')}
                </time>{' '}
                &ndash;{' '}
                <time dateTime={reservation.checkOut}>
                  {format(new Date(reservation.checkOut), 'MMMM d, yyyy')}
                </time>
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6 sm:-mt-8">
        {proposal.notes && (
          <blockquote className="rounded-xl bg-white shadow-md p-6 mb-8 border-l-4 border-orange-400">
            <p className="text-sm text-gray-500 mb-1">A note from your concierge</p>
            <p className="text-gray-700 italic">&ldquo;{proposal.notes}&rdquo;</p>
          </blockquote>
        )}

        <div className="space-y-8 mb-12">
          {itemsByDate.map(([dateKey, dateItems], groupIndex) => (
            <section
              key={dateKey}
              aria-label={
                dateKey === 'unscheduled'
                  ? 'Flexible Scheduling'
                  : `Items for ${format(new Date(dateKey), 'EEEE, MMMM d')}`
              }
            >
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                {dateKey === 'unscheduled' ? (
                  'Flexible Scheduling'
                ) : (
                  <time dateTime={dateKey}>{format(new Date(dateKey), 'EEEE, MMMM d')}</time>
                )}
              </h2>
              <ul className={cn('grid grid-cols-1 gap-5 list-none', dateItems.length > 1 && 'sm:grid-cols-2')}>
                {dateItems.map((item, itemIndex) => (
                  <MemberItemCard
                    key={item.id}
                    item={item}
                    proposalId={proposal.id}
                    canModify={canModify}
                    onRemove={() => setItemToRemove(item.id)}
                    priority={groupIndex === 0 && itemIndex === 0}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="rounded-xl bg-white shadow-lg border border-gray-100 p-4 sm:p-8 mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <span className="text-gray-600 text-base sm:text-lg">Total Estimated Cost</span>
            <span className="text-2xl sm:text-3xl font-bold text-gray-900">
              ${formatPrice(totalPrice)}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {currentStatus === 'sent' && (
              <>
                <Button
                  onClick={handleApprove}
                  loading={updateStatus.isPending}
                  size="lg"
                  className="flex-1"
                >
                  <Check className="h-5 w-5" />
                  Approve Proposal
                </Button>
                <Button onClick={() => setShowRejectModal(true)} variant="danger" size="lg">
                  <X className="h-5 w-5" />
                  Reject
                </Button>
              </>
            )}
            {currentStatus === 'approved' && (
              <Button
                onClick={handlePay}
                loading={updateStatus.isPending}
                size="lg"
                className="flex-1"
              >
                <CreditCard className="h-5 w-5" />
                Pay & Lock In
              </Button>
            )}
            {currentStatus === 'draft' && (
              <p className="text-sm text-gray-400 text-center w-full">
                This proposal is still being prepared by your concierge.
              </p>
            )}
          </div>
        </section>
      </div>

      <ConfirmActionModal
        open={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onConfirm={handleReject}
        title="Reject Proposal"
        description="Are you sure you want to reject this proposal? Your concierge will be notified."
        confirmLabel={rejectProposal.isPending ? 'Rejecting...' : 'Reject Proposal'}
        loading={rejectProposal.isPending}
      />

      <ConfirmActionModal
        open={!!itemToRemove}
        onClose={() => setItemToRemove(null)}
        onConfirm={handleRemoveItem}
        title="Remove Item"
        description="This item will be removed from your itinerary. Your concierge will be notified."
        confirmLabel={removeItem.isPending ? 'Removing...' : 'Remove Item'}
        loading={removeItem.isPending}
      />
    </main>
  );
}

function MemberItemCard({
  item,
  proposalId,
  canModify,
  onRemove,
  priority,
}: {
  item: MemberProposalItem;
  proposalId: string;
  canModify: boolean;
  onRemove: () => void;
  priority: boolean;
}) {
  const category = item.category as ProposalCategory;
  const config = CATEGORY_CONFIG[category];
  const image = SUBCATEGORY_IMAGES[item.subcategory];

  return (
    <li>
      <article className="relative rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all group">
        {canModify && (
          <button
            onClick={onRemove}
            className="absolute top-3 right-3 z-10 rounded-full bg-white/90 backdrop-blur-sm p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 shadow-sm transition-colors"
            aria-label={`Remove ${item.title}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}

        <Link href={`/proposal/${proposalId}/item/${item.id}`}>
          <div className="relative h-48 overflow-hidden">
            {image ? (
              <Image
                src={image}
                alt={item.subcategory}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover w-full h-auto group-hover:scale-105 transition-transform duration-300"
                {...(priority ? { priority: true } : {})}
              />
            ) : (
              <div className="w-full h-full bg-linear-to-br from-orange-400 to-amber-500" />
            )}
            {config && (
              <span
                className={cn(
                  'absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm',
                  config.color,
                )}
              >
                {item.category}
              </span>
            )}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
              {item.subcategory && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {item.subcategory}
                </span>
              )}
              {item.time && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {item.time}
                </span>
              )}
            </div>

            <h4 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h4>

            {item.description && (
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">{item.description}</p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-3 text-xs text-gray-400">
                {item.date && (
                  <time dateTime={item.date.split('T')[0]}>
                    {format(new Date(item.date), 'MMM d')}
                  </time>
                )}
              </div>
              <span className="text-lg font-bold text-gray-900">
                ${formatPrice(item.estimatedPrice)}
              </span>
            </div>

            <div className="mt-4 w-full rounded-xl bg-orange-500 py-2.5 text-center text-sm font-semibold text-white group-hover:bg-orange-600 transition-colors">
              View Details
            </div>
          </div>
        </Link>
      </article>
    </li>
  );
}
