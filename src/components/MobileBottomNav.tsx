'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, DollarSign, FolderKanban, MessageCircle } from 'lucide-react';
import { triggerTapHaptic } from '@/components/NativeCapacitorBridge';

export default function MobileBottomNav() {
  const pathname = usePathname();
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2348169486462';

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Ernesisera (Ernesis Digital Tech)! I would like to discuss a website or web app project.'
  )}`;

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/pricing', label: 'Pricing', icon: DollarSign },
    { href: '/track', label: 'Track', icon: FolderKanban },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-4 items-center px-2 py-1.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === '/' ? pathname === '/' : pathname?.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              onClick={() => triggerTapHaptic()}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold transition ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-500'}`}
              />
              <span>{label}</span>
            </Link>
          );
        })}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => triggerTapHaptic()}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-extrabold text-emerald-600 transition hover:text-emerald-700"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" />
          <span>WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}