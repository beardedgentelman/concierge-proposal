import { X } from 'lucide-react';

interface MemberRejectionProps {
  proposal: { title: string; member: { firstName: string } };
  comment: string;
}

export function MemberRejection({ proposal, comment }: MemberRejectionProps) {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full text-center">
        <div className="rounded-full bg-red-100 w-24 h-24 flex items-center justify-center mx-auto mb-8">
          <X className="h-12 w-12 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Proposal Declined</h1>
        <p className="text-lg text-gray-600 mb-2">
          {proposal.member.firstName}, you&apos;ve declined &ldquo;{proposal.title}&rdquo;.
        </p>
        {comment && (
          <div className="rounded-xl bg-white border border-gray-200 p-4 mt-6 text-left">
            <p className="text-sm text-gray-500 mb-1">Your feedback</p>
            <p className="text-gray-700 italic">&ldquo;{comment}&rdquo;</p>
          </div>
        )}
        <p className="text-sm text-gray-400 mt-8">
          Your concierge team has been notified and will reach out to discuss alternatives.
        </p>
      </div>
    </main>
  );
}
