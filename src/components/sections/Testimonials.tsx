"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      quote: "Their booking system completely eliminated our double-booking problem. We saw a 30% increase in revenue in month one because staff weren't constantly managing calendar conflicts manually.",
      name: "Dr. Amanuel T.",
      role: "Medical Director",
      company: "Addis Care Clinic"
    },
    {
      quote: "We needed a custom API to connect our mobile app with our legacy inventory database. TechCorp built a secure, fast middleware layer in 3 weeks. It handles 10k requests daily without a sweat.",
      name: "Sara B.",
      role: "CTO",
      company: "GebeyaTech"
    },
    {
      quote: "The Telegram automation bot they deployed for our customer support cut our response time from 4 hours to instant. It resolves 60% of tier-1 tickets automatically.",
      name: "Dawit M.",
      role: "Operations Head",
      company: "Swift Logistics"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Trusted by operators.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative"
            >
              <Quote className="w-10 h-10 text-blue-100 absolute top-6 right-6" />
              <p className="text-slate-700 leading-relaxed mb-8 relative z-10 font-medium">
                "{t.quote}"
              </p>
              <div>
                <p className="font-bold text-slate-900">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}, {t.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
