import type { Metadata } from "next";
import { FileText, CheckCircle, Zap, Clock } from "lucide-react";
import RequestForm from "@/components/RequestForm";

export const metadata: Metadata = {
  title: "Request Service",
  description:
    "Submit a service request to ServicePilot. Describe your home repair, renovation, cleaning, rental turnover, or maintenance need and we'll route it to the right local provider.",
};

const steps = [
  {
    icon: FileText,
    text: "Describe your project",
  },
  {
    icon: Zap,
    text: "We qualify & route the request",
  },
  {
    icon: CheckCircle,
    text: "The right provider follows up",
  },
];

export default function RequestServicePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="gradient-navy py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Request a Service
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            Tell us what you need. ServicePilot reviews the details and routes your
            request to the right qualified local provider.
          </p>

          {/* Steps */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-7">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-2 text-sm text-slate-300">
                <step.icon className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                <span>{step.text}</span>
                {index < steps.length - 1 && (
                  <span className="hidden sm:inline text-slate-600 mx-1">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-10 sm:py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {/* Tips */}
          <div className="bg-[#0ea5e9]/8 border border-[#0ea5e9]/20 rounded-2xl p-4 mb-7 flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#0ea5e9] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-[#0a1628]">Takes about 3–4 minutes</p>
              <p className="text-xs text-slate-600 mt-0.5">
                The more detail you provide, the better we can match you with the right provider and scope the project accurately.
              </p>
            </div>
          </div>

          {/* The form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            <RequestForm />
          </div>

          {/* Disclaimer */}
          <p className="mt-5 text-xs text-slate-400 text-center leading-relaxed">
            ServicePilot is starting in the greater Dayton, Ohio region. If you&apos;re
            outside our current area, we&apos;ll let you know and add you to the waitlist.
            Provider verification standards are being developed as the network expands.
          </p>
        </div>
      </section>
    </div>
  );
}
