"use client";

import { motion } from "framer-motion";

export function LogoCarousel() {
  const logos = [
    { name: "Clinic Plus", id: 1 },
    { name: "EduScale", id: 2 },
    { name: "LogisTech", id: 3 },
    { name: "RetailFlow", id: 4 },
    { name: "FinServe", id: 5 },
    { name: "Medica", id: 6 },
    { name: "Clinic Plus", id: 7 }, // Duplicated for infinite scroll illusion
    { name: "EduScale", id: 8 },
    { name: "LogisTech", id: 9 },
    { name: "RetailFlow", id: 10 },
  ];

  return (
    <section className="py-10 border-y border-slate-100 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-sm font-medium text-slate-400 text-center uppercase tracking-wider">
          Trusted by 50+ growing companies to handle critical operations
        </p>
      </div>
      
      <div className="relative flex">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
        
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 20, repeat: Infinity }}
          className="flex whitespace-nowrap items-center gap-16 px-8"
        >
          {logos.map((logo) => (
            <div 
              key={logo.id} 
              className="text-2xl font-bold text-slate-300 flex-shrink-0"
            >
              {logo.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
