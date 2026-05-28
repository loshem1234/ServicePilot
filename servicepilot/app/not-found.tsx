import type { Metadata } from "next";
import { ArrowLeft, Zap } from "lucide-react";
import CTAButton from "@/components/CTAButton";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0ea5e9]/10 mx-auto mb-6">
          <Zap className="w-8 h-8 text-[#0ea5e9]" strokeWidth={2} />
        </div>
        <h1 className="text-5xl font-extrabold text-[#0a1628] mb-3">404</h1>
        <h2 className="text-xl font-semibold text-[#0a1628] mb-3">Page not found</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <CTAButton href="/">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </CTAButton>
          <CTAButton href="/request" variant="outline" size="md">
            Request Service
          </CTAButton>
        </div>
      </div>
    </div>
  );
}
