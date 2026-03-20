'use client';

import { format } from 'date-fns';
import Image from 'next/image';

import { formatPrice } from '@/util/format-price';
import { Modal } from '@/common/ui/Modal';
import { Badge } from '@/common/ui/Badge';
import { Button } from '@/common/ui/Button';
import { CATEGORY_CONFIG, SUBCATEGORY_IMAGES, ProposalItemDraft } from '@/core/proposals/types/proposal';
import { cn } from '@/util/cn';

interface ProposalPreviewModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  notes: string;
  items: ProposalItemDraft[];
  memberName: string;
  destination: string;
  dates: string;
  onSend: () => void;
  onSaveDraft: () => void;
  sending: boolean;
  saving: boolean;
}

export function ProposalPreviewModal({
  open,
  onClose,
  title,
  notes,
  items,
  memberName,
  destination,
  dates,
  onSend,
  onSaveDraft,
  sending,
  saving,
}: ProposalPreviewModalProps) {
  const total = items.reduce((sum, item) => sum + item.estimatedPrice, 0);

  return (
    <Modal open={open} onClose={onClose} title="Preview Proposal" className="max-w-3xl">
      <div className="space-y-6">
        <div className="rounded-xl bg-linear-to-r from-orange-50 to-amber-50 p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">{title || 'Untitled Proposal'}</h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            For {memberName} &middot; {destination} &middot; {dates}
          </p>
          {notes && <p className="text-sm text-gray-600 mt-3 italic">&ldquo;{notes}&rdquo;</p>}
        </div>

        <ul className="space-y-3 list-none">
          {items.map((item) => {
            const config = CATEGORY_CONFIG[item.category];
            const image = SUBCATEGORY_IMAGES[item.subcategory];
            return (
              <li key={item.id} className="flex items-start gap-3 rounded-lg border border-gray-100 p-3 sm:p-4">
                {image ? (
                  <div className="relative w-16 h-12 sm:w-20 sm:h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={image} alt={item.subcategory} fill sizes="80px" className="object-cover w-full h-auto" />
                  </div>
                ) : (
                  <div className={cn('rounded-lg p-2 flex-shrink-0', config.color)}>
                    <div className="w-4 h-4" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                    <span className="font-medium text-sm">{item.title}</span>
                    <Badge className={config.color}>{item.category}</Badge>
                    {item.subcategory && (
                      <span className="hidden sm:inline text-xs text-gray-400">{item.subcategory}</span>
                    )}
                  </div>
                  {item.description && (
                    <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                  )}
                  {item.date && (
                    <p className="text-xs text-gray-400 mt-1">
                      <time dateTime={item.date}>{format(new Date(item.date), 'MMM d, yyyy')}</time>
                      {item.time && <> at <time>{item.time}</time></>}
                    </p>
                  )}
                </div>
                <span className="text-sm font-semibold">
                  ${formatPrice(item.estimatedPrice)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <p className="text-xl font-bold">Total: ${formatPrice(total)}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 sm:justify-end border-t border-gray-100 pt-4">
          <Button variant="secondary" onClick={onClose} className="order-3 sm:order-1">
            Back to Editing
          </Button>
          <Button variant="secondary" onClick={onSaveDraft} loading={saving} className="order-2">
            Save as Draft
          </Button>
          <Button onClick={onSend} loading={sending} className="order-1 sm:order-3">
            Send to Member
          </Button>
        </div>
      </div>
    </Modal>
  );
}
