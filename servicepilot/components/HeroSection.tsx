import { ArrowRight, CheckCircle } from "lucide-react";
import CTAButton from "./CTAButton";

const highlights = [
  "No forms to figure out",
  "Qualified local providers",
  "Starting in Dayton, OH",
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden gradient-navy py-16 sm:py-20 lg:py-28">
      {/* Background decorative elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0ea5e9]/10 rounded-full blur-3xl" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-pulse" />
          <span className="text-xs font-semibold text-[#38bdf8] tracking-wide uppercase">
            Now Building — Dayton Region
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 max-w-4xl mx-auto">
          AI-powered local service{" "}
          <span className="text-gradient">matching</span>,<br className="hidden sm:block" />{" "}
          from request to booked work.
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
          ServicePilot helps homeowners and property managers route home repair,
          renovation, rental turnover, cleaning, and maintenance requests to
          qualified local providers — faster and with far less friction.
        </p>

        {/* Highlight pills */}
        <ul
          className="flex flex-wrap justify-center gap-3 mb-10"
          aria-label="Key benefits"
        >
          {highlights.map((h) => (
            <li
              key={h}
              className="flex items-center gap-1.5 text-sm text-slate-300"
            >
              <CheckCircle className="w-4 h-4 text-[#0ea5e9] shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        {/* CTA buttons — mobile: stacked, desktop: side-by-side */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <CTAButton href="/request" size="xl" className="w-full sm:w-auto">
            Request Service
            <ArrowRight className="w-5 h-5" />
          </CTAButton>
          <CTAButton
            href="/providers#join"
            variant="outline"
            size="xl"
            className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 hover:border-white/50"
          >
            Join as a Provider
          </CTAButton>
        </div>

        {/* How it works teaser */}
        <p className="mt-8 text-sm text-slate-400">
          Tell us what you need. We qualify the request. The right provider follows up.
        </p>
      </div>
    </section>
  );
}
