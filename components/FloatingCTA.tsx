"use client";

import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import CTAButton from "./CTAButton";

// Shown on all main pages except the Request Service page itself
export default function FloatingCTA() {
  const pathname = usePathname();

  // Hide on the request page — user is already there
  if (pathname === "/request") return null;

  return (
    <div
      className="fixed bottom-5 left-0 right-0 z-40 flex justify-center px-4 animate-slide-up pointer-events-none"
      aria-label="Quick access to request service"
    >
      <div className="pointer-events-auto">
        <CTAButton
          href="/request"
          size="lg"
          className="shadow-2xl shadow-sky-500/30 pulse-glow min-w-[200px]"
        >
          Request Service
          <ArrowRight className="w-4 h-4" />
        </CTAButton>
      </div>
    </div>
  );
}
