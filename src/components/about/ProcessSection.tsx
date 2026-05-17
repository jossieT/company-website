"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

export function ProcessSection() {
  const steps = [
    {
      icon: <Search className="w-6 h-6 text-white" />,
      title: "1. Discovery & Audit",
      description: "We don't write a single line of code until we fully understand your business bottlenecks. We map your current workflows and identify where systems can save you money.",
      color: "bg-blue-600"
    },
    {
      icon: <PenTool className="w-6 h-6 text-white" />,
      title: "2. System Architecture",
      description: "We design the data models, user flows, and tech stack. You get a clear blueprint of exactly how the software will function before development starts.",
      color: "bg-indigo-600"
    },
    {
      icon: <Code className="w-6 h-6 text-white" />,
      title: "3. Agile Engineering",
      description: "We build in fast, 2-week sprints. You get staging links to click through the actual software as it's being built, ensuring we are always aligned.",
      color: "bg-violet-600"
    },
    {
      icon: <Rocket className="w-6 h-6 text-white" />,
      title: "4. Deployment & Scale",
      description: "We handle the cloud deployment, data migration, and team training. Once live, we provide SLA-backed support to ensure 99.9% uptime.",
      color: "bg-purple-600"
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            How we build
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our methodology is designed to eliminate risk and ensure the final product perfectly matches your operational needs.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2"></div>

          <div className="space-y-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5 }}
                  className="relative flex items-start md:items-center"
                >
                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}>
                    <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Icon Node */}
                  <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full ${step.color} border-4 border-white shadow-lg flex items-center justify-center z-10`}>
                    {step.icon}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
