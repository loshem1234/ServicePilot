import Link from "next/link";
import { Zap, MapPin, Mail } from "lucide-react";

const footerLinks = {
  Services: [
    { href: "/services", label: "All Services" },
    { href: "/services#handyman", label: "Handyman" },
    { href: "/services#remodeling", label: "Remodeling" },
    { href: "/services#cleaning", label: "Cleaning" },
    { href: "/services#emergency", label: "Emergency" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/providers", label: "For Providers" },
    { href: "/property-managers", label: "Property Managers" },
    { href: "/contact", label: "Contact" },
  ],
  "Get Started": [
    { href: "/request", label: "Request Service" },
    { href: "/providers#join", label: "Join as Provider" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#050c1a] border-t border-white/10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4" aria-label="ServicePilot Home">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#0ea5e9]">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Service<span className="text-[#0ea5e9]">Pilot</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5 max-w-xs">
              AI-powered local service matching. Tell us what you need — we qualify the request and route it to the right provider.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                <span>Starting in Dayton, Ohio</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                <a href="mailto:hello@servicepilot.app" className="hover:text-white transition-colors">
                  hello@servicepilot.app
                </a>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-sm mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-[#0ea5e9] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} ServicePilot. All rights reserved.</p>
          <p className="text-slate-500">
            Provider verification standards are being developed as the network expands.
          </p>
        </div>
      </div>
    </footer>
  );
}
