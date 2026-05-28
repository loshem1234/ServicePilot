import type { Metadata } from "next";
import { Zap, ArrowRight, MapPin, Target, Cpu } from "lucide-react";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "ServicePilot was created to make local services easier to access, more organized, and more intelligent. Learn about our mission to turn every service request into structured, actionable information.",
};

const values = [
  {
    icon: Target,
    title: "Clarity over complexity",
    description:
      "Home services shouldn't require navigating a dozen apps and phone calls. ServicePilot simplifies the process from first request to scheduled work.",
  },
  {
    icon: Cpu,
    title: "AI as the engine, not the message",
    description:
      "Intelligent intake, routing, and follow-up happen behind the scenes. What you see is a clear, simple experience. What powers it is smart.",
  },
  {
    icon: MapPin,
    title: "Local at the core",
    description:
      "We&apos;re building from the ground up in real communities — starting with Dayton, Ohio — not from a generic national database.",
  },
];

const timeline = [
  {
    phase: "Phase 1",
    title: "Platform Launch",
    description: "Public website, intake form, and manual lead routing. Building the Dayton provider network.",
    status: "active",
  },
  {
    phase: "Phase 2",
    title: "Automated Routing",
    description: "Supabase integration, n8n workflow automation, Twilio SMS confirmation, and provider notifications.",
    status: "upcoming",
  },
  {
    phase: "Phase 3",
    title: "Provider Dashboard",
    description: "Dedicated portal for providers to view and manage incoming leads, update availability, and track job history.",
    status: "upcoming",
  },
  {
    phase: "Phase 4",
    title: "Regional Expansion",
    description: "Service-area landing pages, additional market entry, and scaled provider onboarding.",
    status: "upcoming",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-navy py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9] shadow-lg shadow-sky-500/30">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-[#38bdf8] font-semibold">About ServicePilot</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
              Making local services smarter,
              <br />
              <span className="text-gradient">one request at a time.</span>
            </h1>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed">
              ServicePilot was created to solve a problem that every homeowner,
              landlord, and property manager knows well: getting the right help
              for a home or property is harder than it should be.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-5">
                Why ServicePilot exists
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Finding a reliable local contractor is still harder than it should
                  be. You search online, leave messages, wait days for responses, repeat
                  the process with three more providers, and still aren&apos;t sure who
                  you&apos;ll actually hear back from.
                </p>
                <p>
                  Property managers face the same problem — multiplied across every unit
                  they manage. A move-out happens, a tenant calls about a repair, a
                  landlord needs a turnover done in five days. The tools available today
                  weren&apos;t built for this pace.
                </p>
                <p>
                  ServicePilot was built to change that. By turning every request into
                  structured, organized information, we make it possible to route the
                  right job to the right provider — faster, with less friction, and with
                  far less follow-up lost in the noise.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9]/10 shrink-0">
                    <value.icon className="w-5 h-5 text-[#0ea5e9]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0a1628] mb-1">{value.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Region */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <MapPin className="w-8 h-8 text-[#0ea5e9] mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-4">
            Starting in Dayton, Ohio
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ServicePilot is launching in the greater Dayton region — including Kettering,
            Beavercreek, Centerville, Huber Heights, Springfield, and surrounding areas.
          </p>
          <p className="text-slate-600 leading-relaxed">
            We&apos;re building a real, local provider network — not pulling from a national
            directory. The goal is quality, coverage, and trust in real communities. As the
            platform proves itself in Dayton, we&apos;ll expand into additional markets.
          </p>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628] mb-10 text-center">
            Where we&apos;re headed
          </h2>
          <div className="space-y-5">
            {timeline.map((item) => (
              <div
                key={item.phase}
                className={`flex gap-5 p-5 rounded-2xl border ${
                  item.status === "active"
                    ? "bg-[#0ea5e9]/5 border-[#0ea5e9]/30"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="shrink-0">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      item.status === "active"
                        ? "bg-[#0ea5e9] text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {item.phase}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-[#0a1628] mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-navy">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Be part of what we&apos;re building
          </h2>
          <p className="text-slate-300 mb-7 leading-relaxed">
            Whether you need a service or want to offer one — ServicePilot is
            the platform that connects both sides better.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <CTAButton href="/request" size="lg">
              Request Service
              <ArrowRight className="w-4 h-4" />
            </CTAButton>
            <CTAButton
              href="/contact"
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
            >
              Get in Touch
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
