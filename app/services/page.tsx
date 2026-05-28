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
  AlertTriangle,
  RefreshCw,
  Zap,
  Scissors,
  Settings,
  House,
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ServicePilot coordinates handyman work, painting, flooring, rental turnovers, cleaning, remodeling, HVAC, plumbing, roofing, landscaping, and emergency repairs in the Dayton area.",
};

const serviceCategories = [
  {
    heading: "Home Maintenance & Repair",
    services: [
      {
        icon: Wrench,
        title: "Handyman",
        description:
          "General repairs, fixes, small installs, and odd jobs. No project too small.",
      },
      {
        icon: Home,
        title: "General Repairs",
        description:
          "Drywall, doors, windows, trim, weatherproofing, and structural fixes.",
      },
      {
        icon: Settings,
        title: "Recurring Maintenance",
        description:
          "Scheduled upkeep, inspection follow-ups, and seasonal maintenance plans.",
      },
      {
        icon: AlertTriangle,
        title: "Emergency Repair",
        description:
          "Urgent issues that can't wait — fast routing to available providers in your area.",
      },
    ],
  },
  {
    heading: "Interior Work",
    services: [
      {
        icon: PaintBucket,
        title: "Interior Painting",
        description:
          "Walls, ceilings, trim, and cabinets. Single rooms to full homes.",
      },
      {
        icon: Layers,
        title: "Flooring",
        description:
          "Hardwood, LVP, tile, carpet — installation, repair, and refinishing.",
      },
      {
        icon: Hammer,
        title: "Remodeling",
        description:
          "Kitchen, bathroom, basement, additions, and full-home renovations.",
      },
      {
        icon: Scissors,
        title: "Carpentry & Trim",
        description:
          "Built-ins, shelving, molding, millwork, and custom woodwork.",
      },
    ],
  },
  {
    heading: "Exterior & Property",
    services: [
      {
        icon: PaintBucket,
        title: "Exterior Painting",
        description: "Siding, trim, decks, porches, and fences.",
      },
      {
        icon: Leaf,
        title: "Landscaping",
        description:
          "Lawn care, mulching, cleanup, pruning, and seasonal maintenance.",
      },
      {
        icon: House,
        title: "Roofing",
        description:
          "Repairs, inspections, gutter cleaning, and full replacements.",
      },
      {
        icon: Zap,
        title: "Pressure Washing",
        description:
          "Driveways, siding, decks, fences, and exterior surfaces.",
      },
    ],
  },
  {
    heading: "Systems & Utilities",
    services: [
      {
        icon: Droplets,
        title: "Plumbing",
        description:
          "Leak repair, fixture installation, drain cleaning, and water heaters.",
      },
      {
        icon: Wind,
        title: "HVAC",
        description:
          "Heating and cooling tune-ups, repairs, filter service, and replacements.",
      },
      {
        icon: Zap,
        title: "Electrical",
        description:
          "Outlet installation, lighting, panel work, and safety inspections.",
      },
    ],
  },
  {
    heading: "Rental & Property Management",
    services: [
      {
        icon: RefreshCw,
        title: "Rental Turnover",
        description:
          "Full unit resets for landlords — cleaning, painting, repairs, and punch lists.",
      },
      {
        icon: Sparkles,
        title: "Deep Cleaning",
        description:
          "Move-out cleans, post-construction cleanup, and intensive detail cleaning.",
      },
      {
        icon: Home,
        title: "Move-Out Repairs",
        description:
          "Patch holes, repaint walls, replace fixtures, and restore units between tenants.",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="gradient-navy py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            Services We Coordinate
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-8">
            From everyday repairs to full renovations — describe what you need and
            ServicePilot routes your request to the right local provider.
          </p>
          <CTAButton href="/request" size="lg">
            Request a Service
          </CTAButton>
        </div>
      </section>

      {/* Service categories */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {serviceCategories.map((category) => (
            <div key={category.heading} id={category.heading.toLowerCase().replace(/\s+/g, "-")}>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0a1628] mb-5 pb-3 border-b border-slate-200">
                {category.heading}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {category.services.map((service) => (
                  <ServiceCard key={service.title} {...service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage notice */}
      <section className="py-10 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-slate-500 text-sm mb-2">
            Service availability may vary by area and current provider network.
          </p>
          <p className="text-slate-500 text-sm">
            ServicePilot is starting in the <strong className="text-[#0a1628]">greater Dayton, Ohio</strong> region
            and expanding into additional markets. If you&apos;re outside our current coverage area,
            submit a request and we&apos;ll let you know when we can help.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 gradient-navy">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Don&apos;t see exactly what you need?
          </h2>
          <p className="text-slate-300 mb-7">
            Submit a request and describe your project. We&apos;ll review it and find the right fit.
          </p>
          <CTAButton href="/request" size="lg">
            Submit a Custom Request
          </CTAButton>
        </div>
      </section>
    </div>
  );
}
