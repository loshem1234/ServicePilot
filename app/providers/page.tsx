import type { Metadata } from "next";
import {
  Briefcase,
  ArrowRight,
  Star,
  Clock,
  FileText,
  Zap,
  Shield,
  TrendingUp,
} from "lucide-react";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "For Providers",
  description:
    "ServicePilot is building a trusted network of local contractors and service businesses in the Dayton area. Join to receive qualified leads, organized project details, and automated follow-up support.",
};

const benefits = [
  {
    icon: FileText,
    title: "Organized Lead Details",
    description:
      "Every opportunity includes scope, location, urgency, budget range, and project description — no guesswork on what the job involves.",
  },
  {
    icon: Star,
    title: "Pre-Qualified Requests",
    description:
      "Leads are reviewed before reaching you. Unserious or incomplete requests are filtered out so you can focus on real opportunities.",
  },
  {
    icon: Zap,
    title: "Automated Follow-Up",
    description:
      "ServicePilot handles initial confirmations and follow-up steps — so fewer leads go cold before you can respond.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Pipeline",
    description:
      "Reach homeowners and property managers in your area who are actively looking for your services.",
  },
  {
    icon: Clock,
    title: "Dashboard Access (Coming Soon)",
    description:
      "A dedicated portal to view and manage incoming opportunities, track status, and update your availability.",
  },
  {
    icon: Shield,
    title: "Trusted Network Standards",
    description:
      "We're building a network where quality matters. Provider standards are being developed as the platform grows.",
  },
];

const serviceTypes = [
  "Handyman",
  "Painting",
  "Flooring",
  "Cleaning",
  "Remodeling",
  "Plumbing",
  "HVAC",
  "Electrical",
  "Roofing",
  "Landscaping",
  "Rental Turnover",
  "Emergency Repair",
];

export default function ProvidersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-navy py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 mb-5">
              <Briefcase className="w-3.5 h-3.5 text-[#0ea5e9]" />
              <span className="text-xs font-semibold text-[#38bdf8] uppercase tracking-wide">
                For Local Service Providers
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              Qualified leads.
              <br />
              <span className="text-gradient">Organized. Local. Yours.</span>
            </h1>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
              ServicePilot is building a trusted network of local contractors and service
              businesses. We qualify every customer request before it reaches you — so
              you spend less time on tire-kickers and more time doing great work.
            </p>
            <CTAButton href="#join" size="lg">
              Join the Provider Network
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </div>
        </div>
      </section>

      {/* What sets this apart */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">
              Not another lead-selling site
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              ServicePilot is an invitation to a better kind of lead network — one that
              respects your time and focuses on quality over volume.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0ea5e9]/30 transition-all"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9]/10 shrink-0">
                  <benefit.icon className="w-5 h-5 text-[#0ea5e9]" strokeWidth={1.8} />
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a1628] text-sm mb-1">{benefit.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service types looking for */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-3">
            We&apos;re looking for providers who offer
          </h2>
          <p className="text-slate-500 mb-9 max-w-xl mx-auto">
            Starting with these core service categories in the Dayton, Ohio area.
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
            {serviceTypes.map((type) => (
              <span
                key={type}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-[#0a1628] shadow-sm"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Join form */}
      <section className="py-16 sm:py-20 gradient-navy" id="join">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Express interest
            </h2>
            <p className="text-slate-300 leading-relaxed">
              ServicePilot is currently building its provider network in the Dayton area.
              Fill out the form below and we&apos;ll reach out as opportunities become available.
            </p>
          </div>

          <ProviderInterestForm />
        </div>
      </section>
    </div>
  );
}

// Simple provider interest form (static for now)
function ProviderInterestForm() {
  return (
    <div className="bg-[#0a1628]/60 rounded-2xl border border-white/10 p-6 sm:p-8">
      <form className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="provider-name" className="block text-sm font-medium text-slate-300 mb-1.5">
              Your Name
            </label>
            <input
              id="provider-name"
              type="text"
              placeholder="John Smith"
              className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9]"
            />
          </div>
          <div>
            <label htmlFor="provider-phone" className="block text-sm font-medium text-slate-300 mb-1.5">
              Phone Number
            </label>
            <input
              id="provider-phone"
              type="tel"
              placeholder="(555) 123-4567"
              className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9]"
            />
          </div>
        </div>
        <div>
          <label htmlFor="provider-email" className="block text-sm font-medium text-slate-300 mb-1.5">
            Email Address
          </label>
          <input
            id="provider-email"
            type="email"
            placeholder="john@mybusiness.com"
            className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9]"
          />
        </div>
        <div>
          <label htmlFor="provider-business" className="block text-sm font-medium text-slate-300 mb-1.5">
            Business Name
          </label>
          <input
            id="provider-business"
            type="text"
            placeholder="Smith's Painting Co."
            className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9]"
          />
        </div>
        <div>
          <label htmlFor="provider-services" className="block text-sm font-medium text-slate-300 mb-1.5">
            Services You Offer
          </label>
          <textarea
            id="provider-services"
            rows={3}
            placeholder="e.g. Interior/exterior painting, drywall repair, cabinet refinishing"
            className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] resize-none"
          />
        </div>
        <div>
          <label htmlFor="provider-area" className="block text-sm font-medium text-slate-300 mb-1.5">
            Service Area
          </label>
          <input
            id="provider-area"
            type="text"
            placeholder="e.g. Dayton, Kettering, Beavercreek, Springfield"
            className="w-full px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9]"
          />
        </div>
        <CTAButton type="submit" size="lg" fullWidth>
          Express Interest
          <ArrowRight className="w-4 h-4" />
        </CTAButton>
        <p className="text-xs text-slate-500 text-center">
          No commitment required. We&apos;ll reach out when opportunities matching your profile are available.
        </p>
      </form>
    </div>
  );
}
