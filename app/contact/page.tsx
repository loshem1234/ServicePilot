import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with ServicePilot. Questions, provider inquiries, partnership ideas, or feedback — we'd love to hear from you. Serving the Dayton, Ohio region.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="gradient-navy py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Questions, provider inquiries, partnership ideas, or feedback — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact form section */}
      <ContactForm />
    </div>
  );
}
