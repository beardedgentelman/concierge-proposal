import { Check } from 'lucide-react';
import Image from 'next/image';

import { formatPrice } from '@/util/format-price';

interface MemberConfirmationProps {
  proposal: { title: string; totalPrice: number; member: { firstName: string } };
  reservation: { propertyName: string; destination: string } | null;
}

export function MemberConfirmation({ proposal, reservation }: MemberConfirmationProps) {
  return (
    <main className="min-h-screen bg-linear-to-br from-orange-500 via-amber-500 to-orange-600 flex flex-col items-center justify-center p-6">
      <div className="mb-8">
        <Image
          src="/logo.png"
          alt="Exclusive Resorts"
          width={160}
          height={40}
          loading="eager"
          className="brightness-0 invert"
          style={{ width: 160, height: 'auto' }}
        />
      </div>
      <div className="max-w-lg w-full text-center">
        <div className="rounded-full bg-white/20 w-24 h-24 flex items-center justify-center mx-auto mb-8">
          <Check className="h-12 w-12 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">You&apos;re All Set!</h1>
        <p className="text-xl text-orange-100 mb-2">
          {proposal.member.firstName}, your itinerary is confirmed.
        </p>
        <p className="text-orange-100 mb-8">
          <span className="font-semibold">{proposal.title}</span>
          {reservation && (
            <>
              {' '}
              at {reservation.propertyName}, {reservation.destination}
            </>
          )}
        </p>
        <div className="rounded-xl bg-white/10 backdrop-blur-sm p-6 mb-8">
          <p className="text-orange-100 text-sm">Total Paid</p>
          <p className="text-4xl font-bold text-white">${formatPrice(proposal.totalPrice)}</p>
        </div>
        <p className="text-sm text-orange-200">
          A confirmation email has been sent. Your concierge team will be in touch with final
          details.
        </p>
      </div>
    </main>
  );
}
