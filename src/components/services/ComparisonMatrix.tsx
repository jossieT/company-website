import { Check, Minus } from "lucide-react";

export function ComparisonMatrix() {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Which approach is right for you?
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Compare off-the-shelf SaaS, Custom Development, and our Enterprise Retainer.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="py-6 px-4 text-left text-slate-400 font-medium w-1/4">Feature / Approach</th>
                <th className="py-6 px-4 text-left font-bold text-lg w-1/4">Generic SaaS</th>
                <th className="py-6 px-4 text-left font-bold text-lg text-blue-400 w-1/4 bg-blue-900/20 rounded-t-xl">Custom Development</th>
                <th className="py-6 px-4 text-left font-bold text-lg text-orange-400 w-1/4">Enterprise Retainer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">Time to Launch</td>
                <td className="py-6 px-4 text-slate-400">Immediate (Hours)</td>
                <td className="py-6 px-4 bg-blue-900/20">Weeks to Months</td>
                <td className="py-6 px-4 text-slate-400">Continuous Iteration</td>
              </tr>
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">Workflow Fit</td>
                <td className="py-6 px-4 text-slate-400">You adapt to the software</td>
                <td className="py-6 px-4 font-semibold text-white bg-blue-900/20">Software adapts to you</td>
                <td className="py-6 px-4 font-semibold text-white">Software adapts to you</td>
              </tr>
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">IP Ownership</td>
                <td className="py-6 px-4 text-slate-500"><Minus className="w-5 h-5" /></td>
                <td className="py-6 px-4 text-green-400 bg-blue-900/20"><Check className="w-5 h-5" /></td>
                <td className="py-6 px-4 text-green-400"><Check className="w-5 h-5" /></td>
              </tr>
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">Support Level</td>
                <td className="py-6 px-4 text-slate-400">Ticket-based (Slow)</td>
                <td className="py-6 px-4 text-slate-300 bg-blue-900/20">Project Handover</td>
                <td className="py-6 px-4 font-semibold text-orange-400">Dedicated Account Manager</td>
              </tr>
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">Continuous AI Upgrades</td>
                <td className="py-6 px-4 text-slate-500"><Minus className="w-5 h-5" /></td>
                <td className="py-6 px-4 text-slate-500 bg-blue-900/20"><Minus className="w-5 h-5" /></td>
                <td className="py-6 px-4 text-green-400"><Check className="w-5 h-5" /></td>
              </tr>
              <tr>
                <td className="py-6 px-4 font-medium text-slate-300">Best For</td>
                <td className="py-6 px-4 text-sm text-slate-400">Solo founders, testing ideas</td>
                <td className="py-6 px-4 text-sm font-medium text-blue-200 bg-blue-900/20 rounded-b-xl border-b-4 border-blue-600">Companies with unique bottlenecks</td>
                <td className="py-6 px-4 text-sm font-medium text-orange-200">Scaling enterprises needing a tech partner</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
