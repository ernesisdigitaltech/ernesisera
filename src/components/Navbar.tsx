'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowLeftRight, Sparkles } from 'lucide-react'; // Removed Code2
import { useCurrency } from '@/context/CurrencyContext';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About Dev' },
  { href: '/blog', label: 'Blog' },
  { href: '/support', label: 'Support' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { currency, toggleCurrency } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: 10, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            // CHANGED: Replaced Code2 with logo.png
            className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-md shadow-indigo-500/20"
          >
            <img
              src="/images/logo.png"
              alt="Ernesisera Logo"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-slate-900">
              Ernesis<span className="text-indigo-600">era</span>
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Ernesis Digital Tech
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-[13px] h-0.5 rounded-full bg-indigo-600"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Currency Switcher & CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleCurrency}
            title="Switch currency (₦1,500 = $1)"
            className="group flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50/60"
          >
            <span
              className={`rounded-full px-2 py-0.5 transition ${
                currency === 'NGN'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-500'
              }`}
            >
              ₦ NGN
            </span>
            <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400 transition-transform duration-300 group-hover:rotate-180 group-hover:text-indigo-600" />
            <span
              className={`rounded-full px-2 py-0.5 transition ${
                currency === 'USD'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-500'
              }`}
            >
              $ USD
            </span>
          </button>

          <Link
            href="/support"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-600"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            Start Project
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleCurrency}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-800"
          >
            {currency === 'NGN' ? '₦ NGN' : '$ USD'}
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2">
                <Link
                  href="/support"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  Request a Website Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}