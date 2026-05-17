"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Shield } from "lucide-react";
import Link from "next/link";

export function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [authStatus, setAuthStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.email.trim()) {
      newErrors.email = "Corporate email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid corporate email address.";
    }
    if (!formData.password) {
      newErrors.password = "Security passcode is required.";
    }
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setAuthStatus("idle");

    try {
      // Simulate OAuth API request
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Simulated mock logic: accept any valid corporate email + pass to show success
      if (formData.password.length >= 6) {
        setAuthStatus("success");
      } else {
        setErrors({ password: "Passcode must be at least 6 characters." });
        setAuthStatus("error");
      }
    } catch (err) {
      setAuthStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 md:p-8">
      
      {/* Distraction-free Exit */}
      <Link href="/" className="inline-flex items-center text-slate-500 hover:text-slate-900 text-sm font-medium mb-8 transition-colors group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Homepage
      </Link>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-950 tracking-tight">Access Portal</h2>
        <p className="text-slate-500 mt-2">Log in to view project staging, code vaults, and milestones.</p>
      </div>

      {authStatus === "success" && (
        <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex gap-3 items-start mb-6">
          <Shield className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Authentication Verified!</span>
            <p className="text-sm mt-1">Redirecting to your secure repository vault...</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Corporate Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-slate-200"
            }`}
            placeholder="you@company.com"
            disabled={loading || authStatus === "success"}
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-semibold text-slate-700">Security Passcode</label>
            <a href="#" className="text-xs font-semibold text-blue-600 hover:underline">Forgot passcode?</a>
          </div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.password ? "border-red-500" : "border-slate-200"
            }`}
            placeholder="••••••••"
            disabled={loading || authStatus === "success"}
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between py-1">
          <label className="flex items-center gap-2 cursor-pointer select-none text-sm text-slate-600">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              disabled={loading || authStatus === "success"}
            />
            Keep me authenticated
          </label>
        </div>

        <Button
          type="submit"
          disabled={loading || authStatus === "success"}
          className="w-full bg-slate-950 hover:bg-slate-900 text-white font-semibold h-12 shadow-md hover:-translate-y-0.5 transition-transform"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Securing connection...
            </>
          ) : (
            "Authenticate Portal Access"
          )}
        </Button>
      </form>

      {/* Corporate Disclaimer */}
      <p className="mt-8 text-center text-xs text-slate-400">
        Secured by AES-256 Protocol. Unauthorized access attempts are monitored and recorded.
      </p>
    </div>
  );
}
