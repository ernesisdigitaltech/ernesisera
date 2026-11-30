'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Landmark,
  ShoppingBag,
  Stethoscope,
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Truck,
  Cpu,
} from 'lucide-react';

export interface IndustryItem {
  name: string;
  description: string;
  gradient: string;
  glow: string;
  icon: React.ElementType;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    name: 'Fintech & Payments',
    description: 'Wallets, payment gateways, investment portals & financial dashboards.',
    gradient: 'from-indigo-500 to-blue-600',
    glow: 'group-hover:shadow-indigo-500/25',
    icon: Landmark,
  },
  {
    name: 'E-Commerce & Retail',
    description: 'High-converting online stores with inventory, cart & local/global checkout.',
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'group-hover:shadow-emerald-500/25',
    icon: ShoppingBag,
  },
  {
    name: 'Healthcare & Clinics',
    description: 'Patient appointment booking, telemedicine info hubs & medical portals.',
    gradient: 'from-rose-500 to-pink-600',
    glow: 'group-hover:shadow-rose-500/25',
    icon: Stethoscope,
  },
  {
    name: 'Real Estate & Construction',
    description: 'Property listings, virtual tour showcases, agent CRM & lead funnels.',
    gradient: 'from-amber-500 to-orange-600',
    glow: 'group-hover:shadow-amber-500/25',
    icon: Building2,
  },
  {
    name: 'EdTech & Schools',
    description: 'Student portals, course platforms, admissions & CBT exam workflows.',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'group-hover:shadow-violet-500/25',
    icon: GraduationCap,
  },
  {
    name: 'Hospitality & Food',
    description: 'Hotel reservations, digital menus, table booking & event showcases.',
    gradient: 'from-orange-500 to-red-500',
    glow: 'group-hover:shadow-orange-500/25',
    icon: UtensilsCrossed,
  },
  {
    name: 'Logistics & Mobility',
    description: 'Shipment tracking, dispatch request forms & fleet service websites.',
    gradient: 'from-cyan-500 to-sky-600',
    glow: 'group-hover:shadow-cyan-500/25',
    icon: Truck,
  },
  {
    name: 'SaaS & Custom Startups',
    description: 'Full-stack MVPs, user dashboards, role permissions & API integrations.',
    gradient: 'from-fuchsia-500 to-indigo-600',
    glow: 'group-hover:shadow-fuchsia-500/25',
    icon: Cpu,
  },
];

export default function AnimatedIndustryGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {INDUSTRIES.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            whileHover={{ y: -6 }}
            className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl ${item.glow}`}
          >
            <motion.div
              whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
              transition={{ duration: 0.45 }}
              className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md`}
            >
              <Icon className="h-6 w-6" />
            </motion.div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
              {item.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {item.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}