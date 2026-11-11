"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FacultyAccordion({ faculty, departments, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow mb-6 overflow-hidden">
      {/* Accordion Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-primary/5 text-primary">
            <BookOpen size={24} />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-ink">{faculty}</h3>
            <p className="text-slate-500 text-sm mt-1">{departments.length} Departments</p>
          </div>
        </div>
        <div className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-primary hover:text-white transition-colors">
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {departments.map((dept) => (
                    <Link 
                      key={dept.id}
                      href={`/final-year/${dept.slug}`}
                      className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-surface hover:border-primary/30 hover:bg-primary/5 transition-colors cursor-pointer group"
                    >
                      <div>
                        <span className="text-slate-700 font-bold group-hover:text-primary transition-colors block">{dept.name}</span>
                        <span className="text-xs text-slate-500">{dept.topics.length} topics available</span>
                      </div>
                      <ArrowRight size={18} className="text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                  {departments.length === 0 && (
                    <p className="text-slate-500 text-sm italic col-span-2">No departments listed yet for this faculty.</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}