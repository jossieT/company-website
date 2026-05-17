"use client";

import { motion } from "framer-motion";

export function CareersHero() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-slate-900 text-white relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute right-10 top-10 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold tracking-widest text-blue-500 uppercase mb-6"
          >
            Careers
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-8"
          >
            Build the future of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              enterprise systems.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            We are looking for elite engineers, builders, and operators who thrive in autonomous, high-ownership environments.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
