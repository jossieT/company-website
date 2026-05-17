import { Laptop, Gift, Landmark, Clock } from "lucide-react";

export function PerksSection() {
  const perks = [
    {
      icon: <Laptop className="w-6 h-6 text-blue-600" />,
      title: "Top-tier Setup",
      description: "Get a brand new MacBook Pro, high-resolution external monitors, and any peripherals you need to work efficiently."
    },
    {
      icon: <Gift className="w-6 h-6 text-orange-600" />,
      title: "Continuous Learning",
      description: "An annual learning budget for books, online courses, and global technical certifications."
    },
    {
      icon: <Landmark className="w-6 h-6 text-emerald-600" />,
      title: "Premium Health",
      description: "Comprehensive medical cover for you and your dependents, ensuring peace of mind."
    },
    {
      icon: <Clock className="w-6 h-6 text-purple-600" />,
      title: "Flexible Hours",
      description: "We focus on outcomes, not active hours. Work when and where you are most productive."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Everything you need to do your best work
          </h2>
          <p className="text-slate-600 text-lg">
            We provide competitive packages and support resources to make sure our team stays fully energized and supported.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {perks.map((perk, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-md transition-shadow">
              <div className="bg-white border border-slate-100 p-3 rounded-xl w-fit mb-6 shadow-sm">
                {perk.icon}
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-3">{perk.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{perk.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
