"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    budget: "$5,000 - $15,000",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address.";
    }
    if (!formData.description.trim()) newErrors.description = "Please describe your project.";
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
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          budget: "$5,000 - $15,000",
          description: ""
        });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Direct Info & Trust */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Let's talk specs.</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Prefer direct contact? Reach out via phone or email, or drop by our engineering lab in Addis Ababa.
              </p>

              <div className="space-y-6 mb-12">
                <div className="flex gap-4">
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-blue-600 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">Email</h3>
                    <a href="mailto:hello@techcorp.com" className="text-slate-600 hover:text-blue-600 transition-colors">
                      hello@techcorp.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-blue-600 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">Phone</h3>
                    <a href="tel:+251911000000" className="text-slate-600 hover:text-blue-600 transition-colors">
                      +251 911 000 000
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl text-blue-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">HQ Location</h3>
                    <p className="text-slate-600">Bole, Addis Ababa, Ethiopia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Trust Signal */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800">
              <h4 className="font-bold text-blue-400 mb-2">Our Response SLA</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                All systems architecture requests receive a technical review within 24 hours. No sales spam, only actionable engineering advice.
              </p>
            </div>
          </div>

          {/* Right Column: Stateful Lead Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {status === "success" && (
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Lead Submitted Successfully!</span>
                    <p className="text-sm mt-1">Our architecture team will review your specifications and reply within 24 hours.</p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl flex gap-3 items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Submission Failed</span>
                    <p className="text-sm mt-1">An error occurred while transmitting your request. Please try again or email us directly.</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.name ? "border-red-500" : "border-slate-200"
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.email ? "border-red-500" : "border-slate-200"
                    }`}
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="+251 ..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Acme Corp"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Budget Range</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>$5,000 - $15,000</option>
                  <option>$15,000 - $50,000</option>
                  <option>$50,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Project Brief & Technical Specifications *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full bg-white border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.description ? "border-red-500" : "border-slate-200"
                  }`}
                  placeholder="Describe your current bottlenecks or requirements..."
                ></textarea>
                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-12 shadow-lg hover:-translate-y-0.5 transition-transform shrink-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Transmitting Specs...
                  </>
                ) : (
                  "Book Systems Discovery Audit"
                )}
              </Button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
