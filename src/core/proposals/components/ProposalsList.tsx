'use client';

import { useState } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { FileText, Plus } from 'lucide-react';

import { LoadingSpinner } from '@/common/ui/LoadingSpinner';
import { formatPrice } from '@/util/format-price';
import { useProposals } from '@/core/proposals/hooks/useProposals';
import { PROPOSAL_STATUSES } from '@/core/proposals/types/proposal';
import { Button } from '@/common/ui/Button';
import { Card } from '@/common/ui/Card';
import { StatusBadge } from '@/common/ui/StatusBadge';
import { EmptyState } from '@/common/ui/EmptyState';
import { cn } from '@/util/cn';

export function ProposalsList() {
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);
  const { data: proposals, isLoading } = useProposals(statusFilter);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Proposals</h1>
        <Link href="/dashboard/proposals/new">
          <Button size="sm">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Proposal</span>
            <span className="sm:hidden">New</span>
          </Button>
        </Link>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none" aria-label="Filter proposals by status">
        <button
          onClick={() => setStatusFilter(undefined)}
          className={cn(
            'rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0',
            !statusFilter
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
          )}
        >
          All
        </button>
        {PROPOSAL_STATUSES.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={cn(
              'rounded-full px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium capitalize transition-colors whitespace-nowrap shrink-0',
              statusFilter === status
                ? 'bg-orange-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
            )}
          >
            {status}
          </button>
        ))}
      </nav>

      {isLoading ? (
        <LoadingSpinner />
      ) : !proposals?.length ? (
        <EmptyState
          icon={<FileText className="h-12 w-12" />}
          title="No proposals yet"
          description="Create your first itinerary proposal for a member."
          action={
            <Link href="/dashboard/proposals/new">
              <Button>Create Proposal</Button>
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-3 sm:gap-4 list-none">
          {proposals.map((proposal: Record<string, unknown>) => (
            <li key={proposal.id as string}>
            <Link href={`/dashboard/proposals/${proposal.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900 truncate">{proposal.title as string}</h3>
                      <StatusBadge status={proposal.status as string} />
                    </div>
                    <p className="text-sm text-gray-500">
                      {(proposal.member as Record<string, string>).firstName}{' '}
                      {(proposal.member as Record<string, string>).lastName} &middot;{' '}
                      {(proposal.items as unknown[]).length} items
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0 flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
                    <p className="text-base sm:text-lg font-semibold text-gray-900">
                      ${formatPrice(proposal.totalPrice as number)}
                    </p>
                    <time dateTime={proposal.createdAt as string} className="text-xs text-gray-400">
                      {format(new Date(proposal.createdAt as string), 'MMM d, yyyy')}
                    </time>
                  </div>
                </div>
              </Card>
            </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
