"use client";

import { motion } from "framer-motion";

export function ContactHero() {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6"
        >
          Let's build something <span className="text-blue-600">legendary.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto"
        >
          Have a system bottlenecks to eliminate? Drop us your details, and a systems architect will audit your current workflow for free.
        </motion.p>
      </div>
    </section>
  );
}
