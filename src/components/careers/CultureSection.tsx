"use client";

import { motion } from "framer-motion";

export function CultureSection() {
  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Our Engineering Culture
            </h2>
            <div className="prose prose-lg text-slate-600 space-y-6">
              <p>
                We believe that great software is built by highly autonomous, small teams, not massive corporate bureaucracies. We don't track hours, and we don't micromanage. We focus strictly on the impact and code quality of what you ship.
              </p>
              <p>
                We value engineers who think like system designers. You will work directly with clients, understand their commercial bottlenecks, and design complete end-to-end architectures.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl"
          >
            <h3 className="font-bold text-xl mb-6 text-blue-400">Values we hire for:</h3>
            
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="text-blue-500 font-bold text-lg shrink-0">01.</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Extreme Ownership</h4>
                  <p className="text-slate-400 text-sm">You own features from discovery through to production support. If something breaks, you fix it.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="text-blue-500 font-bold text-lg shrink-0">02.</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Pragmatic Execution</h4>
                  <p className="text-slate-400 text-sm">We value shipping reliable systems that create immediate business value over over-engineered, perfect abstractions.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="text-blue-500 font-bold text-lg shrink-0">03.</div>
                <div>
                  <h4 className="font-bold text-white mb-1">Relentless Curiosity</h4>
                  <p className="text-slate-400 text-sm">You are constantly testing new tech stacks, automation tools, and finding faster ways to build robust systems.</p>
                </div>
              </li>
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
