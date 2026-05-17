"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function FaqSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Common Questions
          </h2>
          <p className="text-lg text-slate-600">
            Clear expectations before we start.
          </p>
        </div>

        <Accordion type="single" className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm px-6 py-2">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-left font-semibold text-slate-900 text-lg py-6">
              Do you outsource development?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 leading-relaxed text-base">
              No. All core engineering is done in-house by our dedicated team of systems architects and developers. This ensures code quality, strict security compliance, and prevents communication breakdowns.
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-left font-semibold text-slate-900 text-lg py-6">
              What happens if our system goes down?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 leading-relaxed text-base">
              Enterprise custom builds come with a strict Service Level Agreement (SLA). We provide 24/7 automated monitoring and emergency engineering support to ensure 99.9% uptime.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-left font-semibold text-slate-900 text-lg py-6">
              Who owns the code for custom development?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 leading-relaxed text-base">
              For full custom development projects, you retain 100% Intellectual Property (IP) ownership of the codebase upon final payment. We provide complete code handovers. For our SaaS subscription models, we retain IP while giving you full access to the platform.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-left font-semibold text-slate-900 text-lg py-6 border-b-0">
              Can you integrate with Ethiopian local payment gateways?
            </AccordionTrigger>
            <AccordionContent className="text-slate-600 leading-relaxed text-base">
              Yes. We have deep experience integrating with local financial APIs including Telebirr, Chapa, CBE Birr, and international gateways like Stripe and PayPal for export businesses.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="mt-16 text-center bg-blue-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Still have questions?</h3>
          <p className="text-slate-600 mb-6">Book a free 30-minute systems discovery call with our architecture team.</p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            Book Systems Audit
          </Button>
        </div>
      </div>
    </section>
  );
}
