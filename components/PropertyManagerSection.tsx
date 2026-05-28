import { Building2, CheckCircle, ArrowRight } from "lucide-react";
import CTAButton from "./CTAButton";

const benefits = [
  "Rental resets and move-out repairs",
  "Tenant turnover punch lists",
  "Cleaning, painting, and flooring",
  "Recurring maintenance scheduling",
  "Organized scope details — no back-and-forth",
  "Faster intake, less follow-up friction",
  "One place to describe and route every job",
  "Better provider matching by project type",
];

export default function PropertyManagerSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#050c1a]" id="property-managers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 mb-5">
              <Building2 className="w-3.5 h-3.5 text-[#0ea5e9]" />
              <span className="text-xs font-semibold text-[#38bdf8] uppercase tracking-wide">
                Built for Property Managers
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Stop chasing quotes.<br />
              <span className="text-gradient">Start routing work.</span>
            </h2>

            <p className="text-slate-400 leading-relaxed mb-6 text-base md:text-lg">
              Managing multiple units means constantly fielding maintenance requests,
              coordinating turnovers, and tracking down quotes. ServicePilot organizes
              every request into structured, actionable information — so the right
              provider can respond fast.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#0ea5e9] shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{benefit}</span>
                </li>
              ))}
            </ul>

            <CTAButton href="/property-managers" size="lg">
              Learn More
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="bg-[#0a1628] rounded-2xl border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#0ea5e9]/20 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-[#0ea5e9]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Turnover Request</p>
                  <p className="text-slate-500 text-xs">Unit 4B — Move-out</p>
                </div>
                <span className="ml-auto text-xs font-medium px-2 py-1 rounded-full bg-amber-500/20 text-amber-400">
                  Routing…
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Service", value: "Rental Turnover + Cleaning" },
                  { label: "Scope", value: "Paint touch-up, deep clean, carpet" },
                  { label: "Urgency", value: "Within 5 days" },
                  { label: "Budget", value: "$500 – $1,000" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-white/8">
                    <span className="text-slate-500 text-xs">{label}</span>
                    <span className="text-slate-200 text-xs font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-[#0ea5e9]">
                <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-pulse" />
                Matching qualified providers in your area…
              </div>
            </div>

            {/* Decorative glow */}
            <div
              className="absolute -inset-4 rounded-3xl bg-[#0ea5e9]/5 blur-2xl -z-10"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
