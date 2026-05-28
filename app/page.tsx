import type { Metadata } from "next";
import {
  Wrench,
  PaintBucket,
  Layers,
  Home,
  Sparkles,
  Hammer,
  Leaf,
  Droplets,
  Wind,
  Warehouse,
  AlertTriangle,
  RefreshCw,
  Zap,
  Clock,
  Shield,
  MapPin,
  FileText,
  ArrowRight,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import HowItWorksStep from "@/components/HowItWorksStep";
import ServiceCard from "@/components/ServiceCard";
import TrustCard from "@/components/TrustCard";
import PropertyManagerSection from "@/components/PropertyManagerSection";
import ProviderSection from "@/components/ProviderSection";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "ServicePilot | AI-Powered Local Service Matching",
  description:
    "Tell us what you need. ServicePilot qualifies the request. The right local provider follows up. Home repair, remodeling, rental turnovers, cleaning, and more.",
};

const services = [
  {
    icon: Wrench,
    title: "Handyman",
    description: "General repairs, fixes, and small projects around the home.",
  },
  {
    icon: PaintBucket,
    title: "Painting",
    description: "Interior and exterior painting for homes and rental units.",
  },
  {
    icon: Layers,
    title: "Flooring",
    description: "Installation, repair, and refinishing for all floor types.",
  },
  {
    icon: RefreshCw,
    title: "Rental Turnover",
    description: "Full-service move-out and unit reset for landlords.",
  },
  {
    icon: Sparkles,
    title: "Cleaning",
    description: "Deep cleaning, move-out cleaning, and recurring service.",
  },
  {
    icon: Hammer,
    title: "Remodeling",
    description: "Kitchen, bathroom, basement, and full-home renovations.",
  },
  {
    icon: Home,
    title: "General Repairs",
    description: "Drywall, doors, windows, trim, and structural fixes.",
  },
  {
    icon: Leaf,
    title: "Landscaping",
    description: "Lawn care, mulching, cleanup, and seasonal maintenance.",
  },
  {
    icon: Droplets,
    title: "Plumbing",
    description: "Leak repair, fixture install, and drain service.",
  },
  {
    icon: Wind,
    title: "HVAC",
    description: "Heating, cooling, tune-ups, and system replacement.",
  },
  {
    icon: Warehouse,
    title: "Roofing",
    description: "Repairs, inspections, gutters, and full replacements.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency",
    description: "Urgent repairs that can't wait — fast provider routing.",
  },
];

const trustItems = [
  {
    icon: Zap,
    title: "Faster Response",
    description:
      "Requests are reviewed and routed quickly — no waiting on voicemail trees or unread emails.",
  },
  {
    icon: FileText,
    title: "Smarter Intake",
    description:
      "ServicePilot structures every request so providers have the details they need before responding.",
  },
  {
    icon: Shield,
    title: "Organized Project Details",
    description:
      "Scope, urgency, budget, and timeline are captured upfront — less back-and-forth for everyone.",
  },
  {
    icon: MapPin,
    title: "Local Service Coverage",
    description:
      "Provider network focused on your area — starting in the greater Dayton region.",
  },
  {
    icon: Clock,
    title: "Follow-Up That Works",
    description:
      "Requests don't disappear into a void. ServicePilot tracks status and keeps things moving.",
  },
  {
    icon: Sparkles,
    title: "Built for Property Managers",
    description:
      "Ideal for rental resets, punch lists, multi-unit maintenance, and fast turnover coordination.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <HeroSection />

      {/* ── HOW IT WORKS ── */}
      <section className="py-16 sm:py-20 bg-slate-50" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2
              id="how-it-works-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-3"
            >
              Simple process. Real results.
            </h2>
            <p className="text-slate-500 text-base md:text-lg max-w-xl mx-auto">
              Three steps from request to coordinated service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            <HowItWorksStep
              step={1}
              title="Describe Your Project"
              description="Tell us what you need — scope, location, urgency, and budget. The more detail you share, the better we can match you."
            />
            <HowItWorksStep
              step={2}
              title="We Qualify & Organize"
              description="ServicePilot reviews the request, structures the details, and identifies the right type of provider for your job."
            />
            <HowItWorksStep
              step={3}
              title="The Right Provider Follows Up"
              description="A qualified local provider receives your organized request and reaches out to confirm scope and schedule."
              isLast
            />
          </div>

          <div className="text-center mt-10">
            <CTAButton href="/request" size="lg">
              Start Your Request
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-16 sm:py-20 bg-white" aria-labelledby="services-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2
              id="services-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-3"
            >
              Services We Coordinate
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              From routine maintenance to full renovations. Tap a card to request that service.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <p className="text-center text-sm text-slate-400">
            Service availability may vary by area and current provider network.{" "}
            <a href="/services" className="text-[#0ea5e9] hover:underline">
              View all services →
            </a>
          </p>
        </div>
      </section>

      {/* ── PROPERTY MANAGERS ── */}
      <PropertyManagerSection />

      {/* ── PROVIDERS ── */}
      <ProviderSection />

      {/* ── TRUST SECTION ── */}
      <section className="py-16 sm:py-20 bg-slate-50" aria-labelledby="trust-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2
              id="trust-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0a1628] mb-3"
            >
              Why ServicePilot
            </h2>
            <p className="text-slate-500 text-base max-w-xl mx-auto">
              A smarter, more organized way to connect with local services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustItems.map((item) => (
              <TrustCard key={item.title} {...item} />
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400 max-w-lg mx-auto">
            Provider verification standards are being developed as the ServicePilot
            network expands. Our goal is a trusted, vetted local provider directory.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA BANNER ── */}
      <section className="gradient-navy py-16 sm:py-20" aria-labelledby="cta-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2
            id="cta-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Ready to get started?
          </h2>
          <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
            Describe your project in minutes. ServicePilot handles the rest.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <CTAButton href="/request" size="xl" className="w-full sm:w-auto">
              Request Service
              <ArrowRight className="w-5 h-5" />
            </CTAButton>
            <CTAButton
              href="/about"
              variant="ghost"
              size="xl"
              className="w-full sm:w-auto text-slate-300 hover:text-white"
            >
              Learn About ServicePilot
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
