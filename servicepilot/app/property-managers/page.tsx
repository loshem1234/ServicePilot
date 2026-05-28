import type { Metadata } from "next";
import {
  Building2,
  CheckCircle,
  ArrowRight,
  Clock,
  FileText,
  RefreshCw,
  Shield,
  Zap,
  Users,
} from "lucide-react";
import CTAButton from "@/components/CTAButton";
import TrustCard from "@/components/TrustCard";

export const metadata: Metadata = {
  title: "For Property Managers",
  description:
    "ServicePilot is purpose-built for property managers and landlords. Faster intake, organized scope details, and better routing for rental turnovers, repairs, and maintenance.",
};

const features = [
  {
    icon: Clock,
    title: "Faster Intake",
    description:
      "Submit a maintenance request in minutes. No phone tag, no waiting on estimates. The right details get captured upfront.",
  },
  {
    icon: FileText,
    title: "Organized Scope Details",
    description:
      "ServicePilot structures every request — unit address, service type, urgency, scope, and budget — so providers have what they need before responding.",
  },
  {
    icon: Zap,
    title: "Smarter Routing",
    description:
      "Requests go to the right provider for the job, not just whoever picks up first. Match by service type, location, and capacity.",
  },
  {
    icon: RefreshCw,
    title: "Rental Turnover Coordination",
    description:
      "Move-out repairs, deep cleaning, painting, flooring, and punch list items — organized and routed as a package.",
  },
  {
    icon: Shield,
    title: "Reduced Follow-Up Friction",
    description:
      "Requests don't get lost. ServicePilot keeps the process moving with structured data and follow-up support.",
  },
  {
    icon: Users,
    title: "Multi-Unit Support",
    description:
      "Managing multiple units? Submit and track requests across your portfolio. Built for landlords and property management teams.",
  },
];

const useCases = [
  "Move-out repairs and punch lists",
  "Rental resets between tenants",
  "Deep cleaning after vacancy",
  "Interior painting for unit turnover",
  "Flooring replacement or repair",
  "Appliance and fixture issues",
  "Recurring property maintenance",
  "Emergency repair routing",
  "Seasonal exterior maintenance",
  "Landscape and yard upkeep",
];

export default function PropertyManagersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-navy py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 mb-5">
              <Building2 className="w-3.5 h-3.5 text-[#0ea5e9]" />
              <span className="text-xs font-semibold text-[#38bdf8] uppercase tracking-wide">
                For Property Managers & Landlords
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              Manage service requests
              <br />
              <span className="text-gradient">without the chaos.</span>
            </h1>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              ServicePilot is purpose-built for rental property owners and
              property managers who need a smarter way to handle maintenance,
              turnover, and repair requests — with less friction and more follow-through.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <CTAButton href="/request" size="lg">
                Submit a Request
                <ArrowRight className="w-4 h-4" />
              </CTAButton>
              <CTAButton
                href="/contact"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                Talk to Us
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">
              Built around how you actually work
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              ServicePilot turns every service request into organized, actionable information.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => (
              <TrustCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-4">
                Common property management scenarios
              </h2>
              <p className="text-slate-600 mb-7 leading-relaxed">
                Whether you own one rental or manage a full portfolio, ServicePilot
                can help coordinate the work that keeps your properties in shape.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {useCases.map((use) => (
                  <li key={use} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0ea5e9] shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{use}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sample intake card */}
            <div className="bg-[#0a1628] rounded-2xl border border-white/10 p-6 shadow-2xl">
              <p className="text-slate-400 text-xs uppercase tracking-wide mb-4">
                Sample Request — Rental Turnover
              </p>
              {[
                { label: "Property", value: "1242 Maple Ave, Unit 3 — Dayton, OH" },
                { label: "Service", value: "Rental Turnover / Move-Out Reset" },
                { label: "Scope", value: "Paint 3 rooms, deep clean, replace carpet in bedroom" },
                { label: "Urgency", value: "Within 5 days — new tenant moving in" },
                { label: "Budget", value: "$800 – $1,500" },
                { label: "Photos", value: "Yes — available to share" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-2.5 border-b border-white/8 gap-0.5">
                  <span className="text-slate-500 text-xs">{label}</span>
                  <span className="text-slate-200 text-xs font-medium sm:text-right max-w-[60%]">{value}</span>
                </div>
              ))}
              <div className="mt-4 flex items-center gap-2 text-xs text-[#0ea5e9]">
                <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-pulse" />
                Routed to 2 qualified providers in your area
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-navy">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Let&apos;s coordinate your next project
          </h2>
          <p className="text-slate-300 mb-7 leading-relaxed">
            Submit a request today and see how ServicePilot simplifies your
            rental service workflow.
          </p>
          <CTAButton href="/request" size="xl">
            Submit a Request
            <ArrowRight className="w-5 h-5" />
          </CTAButton>
        </div>
      </section>
    </div>
  );
}
