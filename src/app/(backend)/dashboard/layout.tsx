import Link from 'next/link';
import Image from 'next/image';
import { FileText, Plus } from 'lucide-react';

import { MobileNav } from '@/common/ui/MobileNav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navLinks = (
    <nav className="space-y-1">
      <Link
        href="/dashboard/proposals"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
      >
        <FileText className="h-4 w-4" />
        Proposals
      </Link>
      <Link
        href="/dashboard/proposals/new"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-orange-600 hover:bg-orange-50"
      >
        <Plus className="h-4 w-4" />
        New Proposal
      </Link>
    </nav>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="hidden md:flex w-64 flex-col border-r border-gray-200 bg-gray-50 p-6">
        <div className="mb-8">
          <Image
            src="/logo.png"
            alt="Exclusive Resorts Concierge"
            width={180}
            height={45}
            loading="eager"
            style={{ width: 180, height: 'auto' }}
          />
        </div>
        {navLinks}
      </aside>

      <div className="flex-1 flex flex-col">
        <div className="md:hidden flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
          <Image
            src="/logo.png"
            alt="Exclusive Resorts Concierge"
            width={140}
            height={35}
            loading="eager"
            style={{ width: 140, height: 'auto' }}
          />
          <MobileNav>{navLinks}</MobileNav>
        </div>

        <main className="flex-1 bg-gray-50/50">{children}</main>
      </div>
    </div>
  );
}
