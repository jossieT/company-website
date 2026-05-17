import { Button } from "@/components/ui/button";

export function OutcomesBanner() {
  return (
    <section className="bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-24 flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Ready to become our next success story?
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-lg">
              We only take on projects where we can guarantee measurable ROI. If your operations are bottlenecking your growth, let's talk.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-lg">
                Contact Sales
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                View Pricing
              </Button>
            </div>
          </div>
          
          <div className="bg-slate-800/50 p-12 md:p-24 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-slate-800">
            <div className="space-y-12">
              <div>
                <div className="text-5xl font-extrabold text-blue-500 mb-2">94%</div>
                <div className="text-xl font-semibold text-white mb-2">Client Retention Rate</div>
                <p className="text-slate-400">Because custom systems become the backbone of the business.</p>
              </div>
              <div>
                <div className="text-5xl font-extrabold text-blue-500 mb-2">&lt;3 Mo</div>
                <div className="text-xl font-semibold text-white mb-2">Average Break-even</div>
                <p className="text-slate-400">Our systems pay for themselves through recovered hours and prevented errors.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
