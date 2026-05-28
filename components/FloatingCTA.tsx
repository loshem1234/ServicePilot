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
    // Pinned to the left side so it doesn't collide with the chat widget on the right
    <div
      className="fixed bottom-5 left-4 sm:left-6 z-40 animate-slide-up"
      aria-label="Quick access to request service"
    >
      <CTAButton
        href="/request"
        size="lg"
        className="shadow-2xl shadow-sky-500/30 pulse-glow"
      >
        Request Service
        <ArrowRight className="w-4 h-4" />
      </CTAButton>
    </div>
  );
}
