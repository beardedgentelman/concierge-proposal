'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { ArrowLeft, Calendar, Clock, MapPin, Tag, ChevronLeft, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/common/ui/Button';
import { ConfirmActionModal } from '@/common/ui/ConfirmActionModal';
import { formatPrice } from '@/util/format-price';
import { useRemoveProposalItem } from '@/core/proposals/hooks/useProposalMutations';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_IMAGES,
  ProposalCategory,
} from '@/core/proposals/types/proposal';
import { cn } from '@/util/cn';

interface ItemDetailProps {
  item: {
    id: string;
    proposalId: string;
    category: string;
    subcategory: string;
    title: string;
    description: string | null;
    date: string | null;
    time: string | null;
    estimatedPrice: number;
    proposal: {
      id: string;
      title: string;
      member: {
        firstName: string;
        lastName: string;
      };
    };
  };
  reservation: {
    destination: string;
    propertyName: string;
  } | null;
  proposalStatus: string;
}

export function MemberItemDetailView({ item, reservation, proposalStatus }: ItemDetailProps) {
  const router = useRouter();
  const removeItem = useRemoveProposalItem();
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  const category = item.category as ProposalCategory;
  const config = CATEGORY_CONFIG[category];
  const image = SUBCATEGORY_IMAGES[item.subcategory];

  const canModify = proposalStatus === 'sent';

  const handleRemoveItem = async (comment?: string) => {
    await removeItem.mutateAsync({
      proposalId: item.proposalId,
      itemId: item.id,
      comment,
    });
    setShowRemoveModal(false);
    router.push(`/proposal/${item.proposalId}`);
  };

  return (
    <main className="min-h-screen bg-white">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4" aria-label="Breadcrumb">
        <Link
          href={`/proposal/${item.proposalId}`}
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-orange-600 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to {item.proposal.title}
        </Link>
      </nav>

      <header className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="relative w-full h-48 sm:h-72 md:h-96 rounded-xl sm:rounded-2xl overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={item.subcategory}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover w-full h-auto"
              priority
            />
          ) : (
            <div className="w-full h-full bg-linear-to-br from-orange-400 via-amber-400 to-orange-500" />
          )}
          {config && (
            <span
              className={cn(
                'absolute top-4 left-4 rounded-full px-4 py-1.5 text-xs font-bold shadow-md',
                config.color,
              )}
            >
              {item.category}
            </span>
          )}
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-5 sm:mt-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">{item.title}</h1>
        <ul className="flex flex-wrap gap-2 list-none">
          {item.date && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold text-white">
              <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <time dateTime={item.date.split('T')[0]}>{format(new Date(item.date), 'MMM d, yyyy')}</time>
            </li>
          )}
          {item.time && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold text-white">
              <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <time>{item.time}</time>
            </li>
          )}
          {reservation && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold text-white">
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {reservation.destination}
            </li>
          )}
          {item.subcategory && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-semibold text-white">
              <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {item.subcategory}
            </li>
          )}
        </ul>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-10">
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Description</h2>
              <div className="h-px bg-gray-200 mb-4" />
              {item.description ? (
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              ) : (
                <p className="text-gray-400 italic">
                  Your concierge will provide more details closer to the date.
                </p>
              )}
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">What&apos;s included</h2>
              <div className="h-px bg-gray-200 mb-4" />
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                  Professional {item.subcategory.toLowerCase()} experience
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                  All equipment and materials provided
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                  Concierge coordination and support
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">What you can expect</h2>
              <div className="h-px bg-gray-200 mb-4" />
              <p className="text-gray-600 leading-relaxed">
                This curated {item.category.toLowerCase()} experience has been personally selected by
                your concierge team{reservation ? ` for your stay at ${reservation.propertyName}, ${reservation.destination}` : ''}.
                Every detail is arranged to ensure a seamless and memorable experience.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-3">Need to know</h2>
              <div className="h-px bg-gray-200 mb-4" />
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                  Pricing is estimated and may vary based on final arrangements
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                  Your concierge will confirm exact timing and logistics
                </li>
                {item.date && (
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0" />
                    Scheduled for <time dateTime={item.date.split('T')[0]}>{format(new Date(item.date), 'EEEE, MMMM d, yyyy')}</time>
                    {item.time && <> at <time>{item.time}</time></>}
                  </li>
                )}
              </ul>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6 rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Booking Information
              </h3>
              <div className="h-px bg-gray-200 my-4" />

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-medium text-gray-900">{item.subcategory}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Category</span>
                  <span className="font-medium text-gray-900">{item.category}</span>
                </div>
                {item.date && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Date</span>
                    <time dateTime={item.date.split('T')[0]} className="font-medium text-gray-900">
                      {format(new Date(item.date), 'MMM d, yyyy')}
                    </time>
                  </div>
                )}
                {item.time && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Time</span>
                    <time className="font-medium text-gray-900">{item.time}</time>
                  </div>
                )}
                {reservation && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Location</span>
                    <span className="font-medium text-gray-900">{reservation.destination}</span>
                  </div>
                )}
              </div>

              <div className="h-px bg-gray-200 mb-4" />

              <div className="flex items-center justify-between mb-6">
                <span className="text-gray-500 text-sm">Estimated price</span>
                <span className="text-2xl font-bold text-gray-900">
                  ${formatPrice(item.estimatedPrice)}
                </span>
              </div>

              {canModify && (
                <>
                  <div className="h-px bg-gray-200 my-4" />
                  <Button
                    variant="danger"
                    size="lg"
                    onClick={() => setShowRemoveModal(true)}
                    className="w-full"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove from Itinerary
                  </Button>
                </>
              )}

              <p className="text-xs text-gray-400 text-center mt-3">
                Part of &ldquo;{item.proposal.title}&rdquo; for{' '}
                {item.proposal.member.firstName} {item.proposal.member.lastName}
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-100 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <Link
            href={`/proposal/${item.proposalId}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to full itinerary
          </Link>
        </div>
      </footer>

      <ConfirmActionModal
        open={showRemoveModal}
        onClose={() => setShowRemoveModal(false)}
        onConfirm={handleRemoveItem}
        title="Remove Item"
        description="This item will be removed from your itinerary. Your concierge will be notified."
        confirmLabel={removeItem.isPending ? 'Removing...' : 'Remove Item'}
        loading={removeItem.isPending}
      />
    </main>
  );
}
