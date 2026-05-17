"use client";

import { motion } from "framer-motion";

export function ProjectsHero() {
  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
        >
          Our impact, <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            measured in numbers.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-16"
        >
          We don't just write code. We engineer systems that drastically reduce manual labor, increase revenue, and scale operations.
        </motion.p>

        {/* Aggregate Metrics */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">$10M+</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Processed</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">50+</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Systems Deployed</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">1M+</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Hours Saved</div>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-1">99.9%</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Uptime</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
