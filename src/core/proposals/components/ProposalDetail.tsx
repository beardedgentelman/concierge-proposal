'use client';

import { useParams } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, Send, ExternalLink, Pencil } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/common/ui/Button';
import { LoadingSpinner } from '@/common/ui/LoadingSpinner';
import { formatPrice } from '@/util/format-price';
import { Card } from '@/common/ui/Card';
import { Badge } from '@/common/ui/Badge';
import { StatusBadge } from '@/common/ui/StatusBadge';
import { useProposalDetail } from '@/core/proposals/hooks/useProposalDetail';
import { useSendProposal } from '@/core/proposals/hooks/useProposalMutations';
import {
  CATEGORY_CONFIG,
  SUBCATEGORY_IMAGES,
  ProposalItemWithFeedback,
} from '@/core/proposals/types/proposal';
import { cn } from '@/util/cn';

export function ProposalDetail() {
  const params = useParams();
  const id = params.id as string;
  const { data: proposal, isLoading } = useProposalDetail(id);
  const sendProposal = useSendProposal();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!proposal) {
    return <p className="text-gray-500">Proposal not found.</p>;
  }

  const handleSend = async () => {
    await sendProposal.mutateAsync(id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/proposals">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{proposal.title}</h1>
            <StatusBadge status={proposal.status} />
          </div>
          <p className="text-sm text-gray-500 mt-1">
            For {proposal.member.firstName} {proposal.member.lastName} &middot; Created{' '}
            <time dateTime={proposal.createdAt}>{format(new Date(proposal.createdAt), 'MMM d, yyyy')}</time>
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          {proposal.status === 'draft' && (
            <>
              <Link href={`/dashboard/proposals/${id}/edit`}>
                <Button variant="secondary" size="sm">
                  <Pencil className="h-4 w-4" />
                  Edit
                </Button>
              </Link>
              <Button onClick={handleSend} loading={sendProposal.isPending} size="sm">
                <Send className="h-4 w-4" />
                Send
              </Button>
            </>
          )}
          {proposal.status !== 'draft' && (
            <Link href={`/proposal/${id}`} target="_blank">
              <Button variant="secondary" size="sm">
                <ExternalLink className="h-4 w-4" />
                Member Page
              </Button>
            </Link>
          )}
        </div>
      </div>

      {proposal.notes && (
        <Card className="bg-amber-50 border-amber-100">
          <p className="text-sm text-gray-700 italic">&ldquo;{proposal.notes}&rdquo;</p>
        </Card>
      )}

      {proposal.status === 'rejected' && proposal.rejectionComment && (
        <Card className="bg-red-50 border-red-100">
          <p className="text-xs font-semibold text-red-600 mb-1">Member Feedback</p>
          <p className="text-sm text-gray-700 italic">&ldquo;{proposal.rejectionComment}&rdquo;</p>
        </Card>
      )}

      <ul className="space-y-3 list-none">
        {proposal.items.map((item: ProposalItemWithFeedback) => {
            const category = item.category as keyof typeof CATEGORY_CONFIG;
            const config = CATEGORY_CONFIG[category];
            const image = SUBCATEGORY_IMAGES[item.subcategory];
            return (
              <li key={item.id}>
              <Card
                className={cn('p-4', item.removedByMember && 'opacity-60 border-red-200 bg-red-50')}
              >
                <div className="flex items-start gap-4">
                  {image ? (
                    <div className="relative w-24 h-18 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={image} alt={item.subcategory} fill sizes="96px" className="object-cover w-full h-auto" />
                    </div>
                  ) : (
                    <div className={cn('rounded-lg p-2 flex-shrink-0', config?.color)}>
                      <div className="w-4 h-4" />
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={cn('font-medium text-sm', item.removedByMember && 'line-through')}>
                        {item.title}
                      </span>
                      {config && <Badge className={config.color}>{item.category}</Badge>}
                      {item.removedByMember && (
                        <Badge className="bg-red-100 text-red-700">Removed by member</Badge>
                      )}
                      {item.subcategory && (
                        <span className="text-xs text-gray-400">{item.subcategory}</span>
                      )}
                    </div>
                    {item.memberComment && (
                      <p className="text-xs text-red-600 mt-1 italic">
                        &ldquo;{item.memberComment}&rdquo;
                      </p>
                    )}
                    {item.description && (
                      <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                    )}
                    {item.date && (
                      <p className="text-xs text-gray-400 mt-1">
                        <time dateTime={item.date.split('T')[0]}>{format(new Date(item.date), 'MMM d, yyyy')}</time>
                        {item.time && <> at <time>{item.time}</time></>}
                      </p>
                    )}
                  </div>
                  <span className={cn('text-sm font-semibold', item.removedByMember && 'line-through text-gray-400')}>
                    ${formatPrice(item.estimatedPrice)}
                  </span>
                </div>
              </Card>
              </li>
            );
          },
        )}
      </ul>

      <div className="flex justify-end pt-2">
        <p className="text-xl font-bold">Total: ${formatPrice(proposal.totalPrice)}</p>
      </div>

      {proposal.sentEmails?.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Email Log</h3>
          <div className="space-y-2">
            {proposal.sentEmails.map(
              (email: { id: string; toEmail: string; sentAt: string; subject: string }) => (
                <div key={email.id} className="text-sm text-gray-600 flex justify-between">
                  <span>
                    Sent to {email.toEmail} &mdash; {email.subject}
                  </span>
                  <time dateTime={email.sentAt} className="text-gray-400">
                    {format(new Date(email.sentAt), 'MMM d, yyyy h:mm a')}
                  </time>
                </div>
              ),
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
