import { Briefcase, CheckCircle, ArrowRight, Star } from "lucide-react";
import CTAButton from "./CTAButton";

const providerBenefits = [
  "Receive qualified, pre-screened opportunities",
  "Organized lead details — scope, urgency, budget",
  "Automated follow-up support",
  "Dashboard access (coming soon)",
  "No chasing unqualified inquiries",
  "Expand your local footprint",
];

export default function ProviderSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50" id="providers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual card — shown first on mobile */}
          <div className="relative order-first lg:order-last">
            <div className="bg-[#0a1628] rounded-2xl border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#0ea5e9]/20 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-[#0ea5e9]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">New Opportunity</p>
                  <p className="text-slate-500 text-xs">Matches your service area</p>
                </div>
                <span className="ml-auto text-xs font-medium px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                  New
                </span>
              </div>

              <div className="space-y-3 mb-5">
                {[
                  { label: "Service", value: "Interior Painting" },
                  { label: "Location", value: "Beavercreek, OH" },
                  { label: "Scope", value: "3-bed, walls + ceilings" },
                  { label: "Timeline", value: "Within 2 weeks" },
                  { label: "Budget", value: "$1,000 – $3,000" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-1.5 border-b border-white/8">
                    <span className="text-slate-500 text-xs">{label}</span>
                    <span className="text-slate-200 text-xs font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs text-slate-400">
                  Qualified by ServicePilot — ready for your response
                </span>
              </div>
            </div>
            <div
              className="absolute -inset-4 rounded-3xl bg-[#0ea5e9]/5 blur-2xl -z-10"
              aria-hidden="true"
            />
          </div>

          {/* Text content */}
          <div className="order-last lg:order-first">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a1628]/10 border border-[#0a1628]/20 mb-5">
              <Briefcase className="w-3.5 h-3.5 text-[#0a1628]" />
              <span className="text-xs font-semibold text-[#0a1628] uppercase tracking-wide">
                For Local Providers
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-4 leading-tight">
              Grow your business with{" "}
              <span className="text-[#0ea5e9]">qualified leads.</span>
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6 text-base md:text-lg">
              ServicePilot is building a trusted network of local contractors and
              service businesses. We qualify every request before it reaches you —
              so you spend less time on tire-kickers and more time on real work.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {providerBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#0ea5e9] shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm">{benefit}</span>
                </li>
              ))}
            </ul>

            <CTAButton href="/providers#join" size="lg">
              Join as a Provider
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
