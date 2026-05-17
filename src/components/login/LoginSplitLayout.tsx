"use client";

import React from "react";
import { LoginForm } from "./LoginForm";
import { ShieldAlert, Server, Activity } from "lucide-react";

export function LoginSplitLayout() {
  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
      
      {/* Left Column: Visual Telemetry (Hidden on mobile) */}
      <div className="hidden lg:flex lg:col-span-5 bg-slate-900 flex-col justify-between p-12 border-r border-slate-800 relative">
        {/* Background grids */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="login-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" className="text-slate-700" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#login-grid)" />
          </svg>
        </div>

        {/* Top: Branding stub */}
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/20">
            TC
          </div>
          <span className="font-extrabold text-white text-lg tracking-tight">TechCorp Portal</span>
        </div>

        {/* Middle: System Diagnostics Log Simulation */}
        <div className="relative z-10 max-w-sm my-auto">
          <h2 className="text-3xl font-bold tracking-tight text-white mb-6 leading-tight">
            Protected Client Environment
          </h2>
          <p className="text-slate-400 mb-10 leading-relaxed text-base">
            Access secure development progress, live staging links, database audits, and milestone releases for your custom software system.
          </p>

          <div className="space-y-4">
            <div className="bg-slate-850 border border-slate-800 bg-slate-850 p-4 rounded-xl flex gap-3 items-center">
              <Server className="w-5 h-5 text-blue-500 shrink-0" />
              <div className="text-sm">
                <div className="text-slate-200 font-semibold">Node Dispatch Engine</div>
                <span className="text-green-500 font-medium">99.9% Online</span>
              </div>
            </div>
            <div className="bg-slate-850 border border-slate-800 bg-slate-850 p-4 rounded-xl flex gap-3 items-center">
              <Activity className="w-5 h-5 text-purple-500 shrink-0" />
              <div className="text-sm">
                <div className="text-slate-200 font-semibold">Staging Synchronizer</div>
                <span className="text-slate-400 font-medium">Listening for pushes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Infrastructure signature */}
        <div className="relative z-10 text-xs text-slate-500 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-slate-500" />
          <span>Security Protocol 1.15 Active</span>
        </div>
      </div>

      {/* Right Column: Form card container */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 bg-white relative">
        <LoginForm />
      </div>

    </div>
  );
}
