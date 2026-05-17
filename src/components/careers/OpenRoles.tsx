"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function OpenRoles() {
  const roles = [
    {
      id: "fullstack-architect",
      title: "Fullstack Systems Architect (React/Node)",
      type: "Full-time / Hybrid (Addis Ababa)",
      experience: "5+ Years",
      summary: "Lead the architecture and development of bespoke enterprise database engines, client dashboards, and POS synchronization systems.",
      stack: "Next.js, TailwindCSS, Node.js, Supabase, PostgreSQL, Docker",
      responsibilities: [
        "Design scalable data models and API contracts",
        "Lead client-side performance audits and database optimization",
        "Develop high-fidelity, secure multi-tenant SaaS dashboards",
        "Mentor junior and mid-level fullstack engineers"
      ]
    },
    {
      id: "ai-engineer",
      title: "AI / LLM Integration Engineer",
      type: "Full-time / Remote Friendly",
      experience: "3+ Years",
      summary: "Build state-of-the-art automated support agents, RAG document search engines, and multi-channel chat automations (Telegram, WhatsApp, Web).",
      stack: "Python, OpenAI APIs, LangChain, LlamaIndex, Vector Databases (pgvector, Pinecone), Node.js",
      responsibilities: [
        "Fine-tune and optimize custom prompt strategies and system prompts",
        "Implement secure, streaming semantic document search architectures (RAG)",
        "Build background job schedulers for heavy data extraction and NLP processing",
        "Manage API usage optimization, routing costs, and rate limits"
      ]
    },
    {
      id: "senior-frontend",
      title: "Senior Frontend Engineer (Next.js/Tailwind)",
      type: "Full-time / Remote Friendly",
      experience: "4+ Years",
      summary: "Craft blindingly fast, pixel-perfect, and highly accessible user interfaces for our dashboards and landing platforms.",
      stack: "React, Next.js, TypeScript, TailwindCSS, Framer Motion, Jest",
      responsibilities: [
        "Translate premium design mocks (Figma) into ultra-performant React architectures",
        "Maintain layout integrity and implement fluid, sub-100ms micro-animations",
        "Enforce strict accessibility protocols (WCAG AA compliance)",
        "Optimize web vital metrics (LCP, FID, CLS) across all core pages"
      ]
    }
  ];

  return (
    <section className="py-24 bg-white" id="open-positions">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Open Positions
          </h2>
          <p className="text-slate-600 text-lg">
            We are actively hiring for these core technical roles.
          </p>
        </div>

        <Accordion type="single" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          {roles.map((role) => (
            <AccordionItem key={role.id} value={role.id} className="bg-white rounded-xl border border-slate-100 px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-left font-bold text-slate-900 text-lg py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full pr-6 gap-2">
                  <span>{role.title}</span>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider w-fit">
                    {role.type}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed text-base pt-2 pb-6">
                <p className="mb-4 font-medium text-slate-800">{role.summary}</p>
                
                <div className="mb-6">
                  <span className="font-bold text-slate-900 text-sm uppercase tracking-wide block mb-1">Experience Required</span>
                  <p className="text-sm">{role.experience}</p>
                </div>

                <div className="mb-6">
                  <span className="font-bold text-slate-900 text-sm uppercase tracking-wide block mb-1">Core Tech Stack</span>
                  <p className="text-sm font-semibold text-slate-800 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">{role.stack}</p>
                </div>

                <div className="mb-6">
                  <span className="font-bold text-slate-900 text-sm uppercase tracking-wide block mb-2">Key Responsibilities</span>
                  <ul className="list-disc pl-5 space-y-2 text-sm">
                    {role.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-sm text-slate-500">Interested in this role?</p>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                    Apply for Role
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-16 text-center bg-blue-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Don't see your role?</h3>
          <p className="text-slate-600 mb-6">We are always looking for exceptional builders. Send us your resume and a link to your GitHub.</p>
          <Button size="lg" variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-100">
            Send General Application
          </Button>
        </div>
      </div>
    </section>
  );
}
