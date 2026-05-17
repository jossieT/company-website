import { ShieldCheck, Zap, HeartHandshake } from "lucide-react";

export function ValuesSection() {
  return (
    <section className="py-24 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Our Engineering Values
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            The principles that govern every line of code we push to production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl">
            <ShieldCheck className="w-8 h-8 text-blue-500 mb-6" />
            <h3 className="text-xl font-bold mb-3">Security by Default</h3>
            <p className="text-slate-400 leading-relaxed">
              We assume systems will be attacked. We build with strict role-based access, encrypted data at rest, and zero-trust architectures from day one.
            </p>
          </div>
          
          <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl">
            <Zap className="w-8 h-8 text-orange-500 mb-6" />
            <h3 className="text-xl font-bold mb-3">Ship Fast, Don't Break Things</h3>
            <p className="text-slate-400 leading-relaxed">
              Speed is a feature, but reliability is a requirement. We use rigorous CI/CD pipelines and automated testing to deploy rapidly without downtime.
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl">
            <HeartHandshake className="w-8 h-8 text-green-500 mb-6" />
            <h3 className="text-xl font-bold mb-3">Long-term Partnership</h3>
            <p className="text-slate-400 leading-relaxed">
              We are not hit-and-run developers. The launch is just day one. We stay on to maintain, scale, and iterate the software as your business grows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
