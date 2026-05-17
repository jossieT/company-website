"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingDown } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function FeaturedProjects() {
  const projects = [
    {
      industry: "Logistics",
      title: "Automated Dispatch & Tracking Engine",
      metric: "↓ 70% decrease in dispatch times",
      metricSub: "from 15 mins to 4 mins per truck",
      tech: ["Next.js", "Node.js", "PostgreSQL"],
      link: "/projects/logistics-dispatch",
      imageColor: "bg-blue-100", // Placeholder for actual image
    },
    {
      industry: "Healthcare",
      title: "Multi-Clinic Patient Management",
      metric: "↑ 30% increase in daily bookings",
      metricSub: "eliminated double-booking entirely",
      tech: ["React", "Supabase", "Tailwind"],
      link: "/projects/clinic-management",
      imageColor: "bg-indigo-100", // Placeholder for actual image
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-4">
            Impact, measured in metrics.
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            We don't just build software, we engineer measurable business outcomes. Explore how our systems transform operations.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-slate-50 rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Data Column */}
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <div className="text-sm font-semibold text-blue-600 tracking-wider uppercase mb-4">
                    {project.industry}
                  </div>
                  <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-6">
                    {project.title}
                  </h3>
                  
                  <div className="bg-green-50 border border-green-100 rounded-xl p-4 mb-8 inline-flex flex-col items-start gap-1">
                    <div className="flex items-center gap-2 text-green-700 font-bold text-lg md:text-xl">
                      <TrendingDown className="w-5 h-5" />
                      {project.metric}
                    </div>
                    <span className="text-green-600 text-sm font-medium">{project.metricSub}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-slate-200 text-slate-700 hover:bg-slate-300">
                        {t}
                      </Badge>
                    ))}
                  </div>

                  <Link 
                    href={project.link}
                    className="inline-flex items-center font-semibold text-slate-900 hover:text-blue-600 transition-colors group/link"
                  >
                    Read Case Study
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Visual Column */}
                <div className={`h-64 lg:h-auto ${project.imageColor} relative overflow-hidden flex items-center justify-center p-8`}>
                  {/* Abstract placeholder for the screenshot */}
                  <motion.div 
                    className="w-full h-full bg-white rounded-xl shadow-2xl border border-slate-200 group-hover:scale-105 transition-transform duration-500 ease-out flex flex-col"
                  >
                    <div className="h-8 border-b border-slate-100 bg-slate-50 flex items-center px-3 gap-1.5 rounded-t-xl">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                    </div>
                    <div className="p-4 flex-1 bg-slate-50/50">
                      {/* Fake UI lines */}
                      <div className="h-4 w-1/3 bg-slate-200 rounded mb-4"></div>
                      <div className="h-20 w-full bg-slate-200 rounded mb-4"></div>
                      <div className="h-20 w-full bg-slate-200 rounded"></div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
