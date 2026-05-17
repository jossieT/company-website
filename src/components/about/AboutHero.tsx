"use client";

import { motion } from "framer-motion";

export function AboutHero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-50 border-b border-slate-200 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-blue-100/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-6"
          >
            Our Mission
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8"
          >
            Building the technological backbone of <span className="text-blue-600">modern businesses.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl"
          >
            We are a team of systems architects and engineers dedicated to scaling enterprises across Africa through rigorous software development and AI automation.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
