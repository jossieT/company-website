"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServiceList() {
  const services = [
    {
      id: "business-systems",
      title: "Business Systems",
      problem: "Paper-based processes, lost revenue from double-bookings, chaotic staff scheduling, and lack of central oversight.",
      features: ["Multi-tenant architecture", "Role-based access control", "Automated reporting", "Real-time sync"],
      benefits: "Eliminates manual data entry, guarantees 99.9% uptime, instantly scales from 1 to 50 locations.",
      industries: "Healthcare, Education, Retail, Service Businesses",
      pricing: "Subscriptions starting at $X/mo or custom licensing",
      cta: "Explore Industry Systems"
    },
    {
      id: "ai-solutions",
      title: "AI Solutions & Automation",
      problem: "Expensive 24/7 customer support, slow response times, repetitive manual data extraction.",
      features: ["Custom LLM integrations", "Telegram/WhatsApp automation", "Semantic data search", "Automated ticketing"],
      benefits: "Drops support costs by 60%, handles 10,000+ simultaneous queries, resolves tier-1 issues instantly.",
      industries: "E-commerce, Logistics, Enterprise Support",
      pricing: "Custom Build + API Usage Retainer",
      cta: "See AI Demos"
    },
    {
      id: "custom-development",
      title: "Custom Development",
      problem: "Off-the-shelf software doesn't fit unique operational workflows, forcing the business to adapt to the software instead of vice versa.",
      features: ["Bespoke architecture", "Proprietary IP ownership", "Exact feature matching", "Scalable infrastructure"],
      benefits: "A 1:1 match for your business logic. Complete control over security and scaling.",
      industries: "High-growth startups, Specialized manufacturing",
      pricing: "High-ticket engagements",
      cta: "Discuss Custom Architecture"
    },
    {
      id: "api-development",
      title: "API Development",
      problem: "Siloed applications that can't talk to each other, requiring manual data bridging.",
      features: ["RESTful & GraphQL architectures", "Rate limiting", "JWT security", "Swagger documentation"],
      benefits: "Seamlessly connect mobile apps to legacy databases or partner networks.",
      industries: "Fintech, Aggregators, SaaS platforms",
      pricing: "Tiered by complexity and endpoint volume",
      cta: "View API Capabilities"
    },
    {
      id: "dashboard-systems",
      title: "Dashboard Systems",
      problem: "Executives flying blind because data is scattered across 15 different spreadsheets and legacy tools.",
      features: ["Real-time data ingestion", "Custom charting", "Export tools", "Mobile-responsive views"],
      benefits: "Complete operational visibility. Spot bottlenecks instantly. Make data-driven decisions.",
      industries: "Import/Export, Enterprise Management, Sales",
      pricing: "Mid-to-high ticket based on data complexity",
      cta: "Preview Dashboard UI"
    },
    {
      id: "erp-integrations",
      title: "ERP Integrations",
      problem: "Need modern web/mobile interfaces but are locked into legacy, clunky ERP databases (SAP, Oracle, local tools).",
      features: ["Two-way sync", "Legacy database wrapping", "Secure tunneling", "Webhook generation"],
      benefits: "Keep your core financial truth in the ERP while giving employees modern web tools.",
      industries: "Manufacturing, Enterprise Retail, Wholesale",
      pricing: "Custom enterprise contracts",
      cta: "Consult an Integration Engineer"
    }
  ];

  return (
    <section className="py-24 bg-white" id="services-detail">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Sticky Sub-nav */}
        <div className="sticky top-20 z-40 bg-white/80 backdrop-blur-md py-4 border-b border-slate-200 mb-16 overflow-x-auto">
          <div className="flex gap-6 min-w-max">
            {services.map((s) => (
              <a 
                key={s.id} 
                href={`#${s.id}`}
                className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-md hover:bg-slate-50"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-32">
          {services.map((service, idx) => (
            <div key={service.id} id={service.id} className="scroll-mt-40">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Left side: Content */}
                <div className="lg:col-span-7">
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                    {service.title}
                  </h2>
                  
                  <div className="mb-8 p-6 bg-red-50/50 border border-red-100 rounded-xl">
                    <h3 className="text-sm font-bold text-red-800 uppercase tracking-wider mb-2">The Problem</h3>
                    <p className="text-slate-700">{service.problem}</p>
                  </div>
                  
                  <div className="mb-8 p-6 bg-green-50/50 border border-green-100 rounded-xl">
                    <h3 className="text-sm font-bold text-green-800 uppercase tracking-wider mb-2">The Solution & Benefits</h3>
                    <p className="text-slate-700">{service.benefits}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Key Features</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-slate-600">
                          <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href="/contact" className="inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition-colors group">
                    {service.cta}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Right side: Meta info */}
                <div className="lg:col-span-5">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sticky top-40">
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Recommended For</h4>
                      <p className="text-slate-900 font-medium">{service.industries}</p>
                    </div>
                    <hr className="border-slate-200 mb-6" />
                    <div className="mb-6">
                      <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Process</h4>
                      <p className="text-slate-700 text-sm">Audit → Architecture → Development → Deployment → Training</p>
                    </div>
                    <hr className="border-slate-200 mb-6" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Pricing Structure</h4>
                      <p className="text-slate-900 font-medium">{service.pricing}</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
