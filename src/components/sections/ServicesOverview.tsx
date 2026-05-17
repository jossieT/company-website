"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Database, Code2, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export function ServicesOverview() {
  const services = [
    {
      title: "ERP & Operations Systems",
      description: "Custom Booking, HR, and Inventory management platforms that scale with your team.",
      icon: <Database className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Custom API & Backends",
      description: "Secure, high-performance architectures linking your legacy tools to modern web apps.",
      icon: <Code2 className="w-6 h-6 text-blue-600" />
    },
    {
      title: "Specialized Industry Platforms",
      description: "HIPAA-compliant Clinic Systems and robust School Management Systems.",
      icon: <HeartPulse className="w-6 h-6 text-blue-600" />
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Systems built to run your business.
          </h2>
          <p className="text-lg text-slate-600">
            We don't build generic websites. We engineer data-driven software that handles your critical daily operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full border-slate-200 hover:border-blue-200 hover:shadow-md transition-all group cursor-pointer">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-slate-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
