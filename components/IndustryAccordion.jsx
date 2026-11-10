"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function IndustryAccordion({ title, desc, icon, sectors }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow mb-6 overflow-hidden">
      {/* Accordion Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start md:items-center justify-between p-6 md:p-8 text-left focus:outline-none"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 flex-1">
          <div className="p-3 md:p-4 rounded-2xl bg-primary/5 text-primary">
            {icon}
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-ink">{title}</h3>
            <p className="text-slate-500 text-sm mt-1 md:mt-2 max-w-xl">{desc}</p>
          </div>
        </div>
        <div className="p-2 mt-2 md:mt-0 rounded-full bg-slate-100 text-slate-500 hover:bg-primary hover:text-white transition-colors">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Accordion Body */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-8 pt-2">
              <div className="border-t border-slate-100 pt-6">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Explore Sectors</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sectors.map((sector, index) => (
                    <Link 
                      key={index}
                      href={sector.link || "/start-project"} 
                      className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-surface hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer group"
                    >
                      <span className="text-slate-700 font-medium">{sector.name}</span>
                      <ArrowUpRight size={18} className="text-slate-300 group-hover:text-primary transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}