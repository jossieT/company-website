"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingDown } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function FeaturedProject() {
  return (
    <section className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50 mb-4 px-3 py-1">Featured Case Study</Badge>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative bg-slate-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Visual Column - Dark Theme Fake UI */}
            <div className="h-80 lg:h-auto bg-slate-800 relative overflow-hidden flex items-center justify-center p-8 lg:order-2 border-b lg:border-b-0 lg:border-l border-slate-700">
              <motion.div 
                className="w-full h-full bg-slate-900 rounded-xl shadow-2xl border border-slate-700 group-hover:scale-105 transition-transform duration-700 ease-out flex flex-col"
              >
                <div className="h-8 border-b border-slate-800 flex items-center px-3 gap-1.5 rounded-t-xl bg-slate-800/50">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600"></div>
                </div>
                <div className="p-6 flex-1 flex flex-col gap-4 relative overflow-hidden">
                  <div className="flex gap-4">
                    <div className="w-1/4 h-24 bg-blue-600/20 border border-blue-500/30 rounded-lg"></div>
                    <div className="flex-1 h-24 bg-green-500/10 border border-green-500/20 rounded-lg"></div>
                  </div>
                  <div className="w-full h-40 bg-slate-800 rounded-lg border border-slate-700"></div>
                  
                  {/* Fake glowing line chart */}
                  <div className="absolute bottom-10 left-10 right-10 h-24">
                     <svg viewBox="0 0 100 30" className="w-full h-full drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]">
                       <path d="M0,20 Q10,10 20,25 T40,15 T60,20 T80,5 T100,10" fill="none" stroke="#22c55e" strokeWidth="1.5" />
                     </svg>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Data Column */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center lg:order-1 relative z-10">
              <div className="text-sm font-semibold text-slate-400 tracking-wider uppercase mb-4">
                Logistics & Supply Chain
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Automated Dispatch & Tracking Engine
              </h3>
              
              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-5 mb-8 inline-flex flex-col items-start gap-1 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-green-400 font-bold text-xl md:text-2xl">
                  <TrendingDown className="w-6 h-6" />
                  ↓ 70% decrease in dispatch times
                </div>
                <span className="text-green-500/80 text-sm font-medium tracking-wide">From 15 mins to 4 mins per truck</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-10">
                {["Next.js", "Node.js", "PostgreSQL", "Redis"].map((t) => (
                  <Badge key={t} variant="secondary" className="bg-slate-800 text-slate-300 hover:bg-slate-700 border-slate-700">
                    {t}
                  </Badge>
                ))}
              </div>

              <Link 
                href="/projects/logistics-dispatch"
                className="inline-flex items-center font-semibold text-white hover:text-blue-400 transition-colors group/link w-fit"
              >
                Read Deep-Dive Case Study
                <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
