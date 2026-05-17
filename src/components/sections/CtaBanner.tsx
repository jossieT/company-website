import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="py-24 bg-blue-600 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Ready to stop managing software and start scaling?
        </h2>
        <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
          Talk to our systems architects. We'll audit your current operations and map out exactly how much time and money a custom system can save you.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="h-14 px-8 text-base bg-white text-blue-700 hover:bg-slate-100 shadow-lg hover:-translate-y-0.5 transition-transform">
            Contact Sales
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-base border-blue-400 text-white hover:bg-blue-700 hover:text-white transition-colors">
            Estimate Project Cost
          </Button>
        </div>
        <p className="mt-6 text-sm text-blue-200">
          Reply within 24 hours. No commitment required.
        </p>
      </div>
    </section>
  );
}
