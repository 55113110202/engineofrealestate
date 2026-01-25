'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { PEListingsStats } from '@/components/pe-listings-stats';
import { PEListingsHero } from '@/components/pe-listings-hero';
import { PEListingsServices } from '@/components/pe-listings-services';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import AssociateLogin from '@/components/associate-login';

export default function PEListingsPage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="w-full min-h-screen">
      <Header />
      
      {/* New "Out of This World" Hero */}
      <PEListingsHero />

      {/* Reimagined Services Section */}
      <PEListingsServices />

      {/* Associate Login Link - Subtle */}
      <div className="flex justify-center py-8">
        <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
          <DialogTrigger asChild>
            <button
              className="text-xs uppercase tracking-widest font-light transition-opacity hover:opacity-70 cursor-pointer bg-transparent border-none"
              style={{
                color: '#999999',
                letterSpacing: '0.15em',
                textDecoration: 'none'
              }}
            >
              ASSOCIATE LOGIN →
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <AssociateLogin onClose={() => setIsLoginOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Section */}
      <PEListingsStats />

      <Footer />
    </div>
  );
}
