"use client";

import { motion } from "framer-motion";
import { Bot, MessageSquare, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AiSolutions() {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Abstract Tech Background */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-10 blur-[100px] pointer-events-none">
        <div className="w-[800px] h-[800px] rounded-full bg-blue-500"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Automate the impossible with AI.
            </h2>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
              We deploy custom Large Language Models and intelligent agents that handle your tier-1 support, automate Telegram workflows, and extract data at scale.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">24/7 AI Customer Support</h3>
                  <p className="text-slate-400">Bots trained on your specific business knowledge base.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Telegram & WhatsApp Auto</h3>
                  <p className="text-slate-400">Seamless conversational booking and lead capture.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Instant Data Processing</h3>
                  <p className="text-slate-400">Extract insights from thousands of PDFs instantly.</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white border-0">
              See AI Demos
            </Button>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[500px] bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Fake Chat UI Mockup */}
            <div className="h-14 bg-slate-800/50 border-b border-slate-700 flex items-center px-4">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="mx-auto text-sm font-medium text-slate-400">Support AI Agent</div>
            </div>
            
            <div className="flex-1 p-6 flex flex-col gap-4">
              <div className="self-end bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%] text-sm">
                How do I integrate the API with our legacy inventory tool?
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="self-start bg-slate-700 text-slate-200 px-4 py-3 rounded-2xl rounded-tl-sm max-w-[90%] text-sm"
              >
                <p className="mb-2">I can help with that! Based on your current stack, you should use our secure webhook tunnel.</p>
                <pre className="bg-slate-900 p-2 rounded-md text-xs text-blue-300 mt-2">
                  <code>POST /api/v1/sync{'\n'}{'{ "inventory_id": 45 }'}</code>
                </pre>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
