import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import ChatWidget from "@/components/ChatWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://servicepilot.app"),
  title: {
    default: "ServicePilot | Local Service Matching",
    template: "%s | ServicePilot",
  },
  description:
    "ServicePilot connects homeowners and property managers with qualified local service providers. Describe your project — we handle the intake, qualification, and routing.",
  keywords: [
    "home services",
    "local contractors",
    "property management",
    "home repair",
    "remodeling",
    "rental turnover",
    "trusted local providers",
    "Dayton Ohio",
    "service matching",
  ],
  openGraph: {
    type: "website",
    siteName: "ServicePilot",
    title: "ServicePilot | Local Service Matching",
    description:
      "The smarter way to request, qualify, and coordinate local home services. Starting in the Dayton region.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ServicePilot | Local Service Matching",
    description:
      "Tell us what you need. ServicePilot qualifies the request. The right provider follows up.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <div className="floating-cta-spacer" />
        <Footer />
        <FloatingCTA />
        <ChatWidget />
      </body>
    </html>
  );
}
