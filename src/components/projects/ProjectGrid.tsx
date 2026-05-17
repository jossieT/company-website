"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, TrendingUp, DollarSign, Clock, Users } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

// Mock data for projects
const ALL_PROJECTS = [
  {
    id: 1,
    industry: "Healthcare",
    title: "Multi-Clinic Patient Management",
    metric: "↑ 30% daily bookings",
    metricIcon: <TrendingUp className="w-5 h-5" />,
    tech: ["React", "Supabase", "Tailwind"],
    link: "/projects/clinic-management",
    color: "bg-blue-50"
  },
  {
    id: 2,
    industry: "Education",
    title: "University Exam Grading Automation",
    metric: "↓ 2000 hours saved per semester",
    metricIcon: <Clock className="w-5 h-5" />,
    tech: ["Next.js", "Python", "AI Vision"],
    link: "/projects/exam-grading",
    color: "bg-indigo-50"
  },
  {
    id: 3,
    industry: "E-commerce",
    title: "WhatsApp Ordering Bot",
    metric: "↑ $50k monthly recurring revenue",
    metricIcon: <DollarSign className="w-5 h-5" />,
    tech: ["Node.js", "WhatsApp API", "Redis"],
    link: "/projects/whatsapp-bot",
    color: "bg-emerald-50"
  },
  {
    id: 4,
    industry: "Retail",
    title: "Multi-store POS & Inventory",
    metric: "↓ 0% stock discrepancies",
    metricIcon: <TrendingUp className="w-5 h-5" />,
    tech: ["React Native", "PostgreSQL", "Express"],
    link: "/projects/retail-pos",
    color: "bg-orange-50"
  },
  {
    id: 5,
    industry: "Service",
    title: "Automated Cleaning Booking App",
    metric: "↑ 500+ daily active cleaners",
    metricIcon: <Users className="w-5 h-5" />,
    tech: ["Next.js", "Stripe", "Supabase"],
    link: "/projects/cleaning-app",
    color: "bg-purple-50"
  },
  {
    id: 6,
    industry: "Healthcare",
    title: "AI Symptom Triage Chatbot",
    metric: "↓ 45% reduction in front-desk calls",
    metricIcon: <Clock className="w-5 h-5" />,
    tech: ["OpenAI", "Next.js", "Vercel"],
    link: "/projects/ai-triage",
    color: "bg-slate-100"
  }
];

const INDUSTRIES = ["All", "Healthcare", "Education", "E-commerce", "Retail", "Service"];

export function ProjectGrid() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = ALL_PROJECTS.filter(project => 
    activeFilter === "All" ? true : project.industry === activeFilter
  );

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filtering Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Explore the Archive</h2>
            <p className="text-slate-500 mt-2">Filter case studies by industry.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((industry) => (
              <button
                key={industry}
                onClick={() => setActiveFilter(industry)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === industry 
                    ? "bg-slate-900 text-white shadow-md" 
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
              >
                {/* Visual Top Half */}
                <div className={`h-48 ${project.color} p-6 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
                  <motion.div className="w-full h-full bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-white/40 group-hover:scale-105 transition-transform duration-500"></motion.div>
                </div>

                {/* Data Bottom Half */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                    {project.industry}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-6 inline-flex items-center gap-2 text-green-700 font-bold text-sm">
                    {project.metricIcon}
                    {project.metric}
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <Badge key={t} variant="outline" className="text-slate-500 border-slate-200">
                          {t}
                        </Badge>
                      ))}
                    </div>
                    <Link 
                      href={project.link}
                      className="inline-flex items-center font-semibold text-slate-900 hover:text-blue-600 transition-colors group/link text-sm"
                    >
                      Read Case Study
                      <ArrowRight className="ml-1.5 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24 text-slate-500">
            No projects found for this category yet.
          </div>
        )}
      </div>
    </section>
  );
}
