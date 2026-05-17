"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-8">
            <Link href="/" className="font-bold text-2xl tracking-tight text-slate-900">
              TechCorp<span className="text-blue-600">.</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link href="/services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                Services
              </Link>
              <Link href="/projects" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                Projects
              </Link>
              <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
                Company
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              Client Login
            </Link>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white shadow-md transition-all hover:-translate-y-0.5">
              Contact Sales
            </Button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link href="/services" className="block text-base font-medium text-slate-900">
                Services
              </Link>
              <Link href="/projects" className="block text-base font-medium text-slate-900">
                Projects
              </Link>
              <Link href="/about" className="block text-base font-medium text-slate-900">
                Company
              </Link>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                <Link href="/login" className="text-base font-medium text-slate-600">
                  Client Login
                </Link>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">
                  Contact Sales
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
