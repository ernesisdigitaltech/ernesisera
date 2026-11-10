"use client";

import { motion } from "framer-motion";

export default function ServiceCard({ icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-glow hover:border-primary/30 transition-all duration-300"
    >
      <div className="mb-5 p-3 w-fit rounded-xl bg-gradient-to-br from-primary to-cyan text-white group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}