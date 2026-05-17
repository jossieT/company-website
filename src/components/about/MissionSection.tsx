"use client";

import { motion } from "framer-motion";
import { Target, Lightbulb, TrendingUp } from "lucide-react";

export function MissionSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Why we exist
            </h2>
            <div className="prose prose-lg text-slate-600 mb-8">
              <p>
                Across Africa, incredible businesses are hitting growth ceilings not because of market demand, but because their internal operations are chaotic. Spreadsheets break, manual data entry causes expensive errors, and off-the-shelf software rarely fits local workflows.
              </p>
              <p>
                We exist to fix that. We partner with ambitious clinics, schools, logistics companies, and service providers to architect the precise software systems they need to break past their operational limits.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <div className="mt-1 bg-blue-100 text-blue-600 p-2 rounded-lg h-fit">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Eliminate Manual Labor</h3>
                <p className="text-slate-600">If a task is repetitive, we build a system to automate it.</p>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <div className="mt-1 bg-orange-100 text-orange-600 p-2 rounded-lg h-fit">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Leverage AI Intelligently</h3>
                <p className="text-slate-600">We deploy AI where it actually saves money, not just for buzzwords.</p>
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <div className="mt-1 bg-green-100 text-green-600 p-2 rounded-lg h-fit">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">Scale Without Limits</h3>
                <p className="text-slate-600">Our enterprise architectures ensure you can grow from 1 to 100 locations effortlessly.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
