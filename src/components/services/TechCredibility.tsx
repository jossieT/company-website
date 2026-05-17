import { Shield, Server, Zap } from "lucide-react";

export function TechCredibility() {
  return (
    <section className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
              Enterprise-grade infrastructure.
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We don't use WordPress or cheap shared hosting. We build on the same modern edge-computing stacks used by companies like Vercel, Stripe, and OpenAI.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <Shield className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900">Bank-level Security</h3>
                  <p className="text-slate-600 text-sm">End-to-end encryption, role-based access controls, and regular penetration testing.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Server className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900">99.9% Uptime SLAs</h3>
                  <p className="text-slate-600 text-sm">Deployed on distributed edge networks ensuring your system never goes down during critical hours.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Zap className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h3 className="font-semibold text-slate-900">Sub-100ms API Responses</h3>
                  <p className="text-slate-600 text-sm">Optimized database indexing and caching strategies for lightning-fast UI.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative dots */}
            <div className="absolute top-0 right-0 p-4 opacity-20">
               <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="5" cy="5" r="5" fill="currentColor" className="text-blue-600"/>
                  <circle cx="25" cy="5" r="5" fill="currentColor" className="text-blue-600"/>
                  <circle cx="45" cy="5" r="5" fill="currentColor" className="text-blue-600"/>
                  <circle cx="5" cy="25" r="5" fill="currentColor" className="text-blue-600"/>
                  <circle cx="25" cy="25" r="5" fill="currentColor" className="text-blue-600"/>
                  <circle cx="45" cy="25" r="5" fill="currentColor" className="text-blue-600"/>
               </svg>
            </div>

            <h3 className="font-bold text-slate-900 mb-6">Core Technologies</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {['Next.js', 'React', 'TailwindCSS', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'Redis', 'Vercel'].map(tech => (
                <div key={tech} className="bg-white border border-slate-200 rounded-lg p-3 text-center text-sm font-medium text-slate-700 shadow-sm">
                  {tech}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
