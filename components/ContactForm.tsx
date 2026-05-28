"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, CheckCircle, Loader2, ArrowRight } from "lucide-react";
import CTAButton from "./CTAButton";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@servicepilot.app",
    href: "mailto:hello@servicepilot.app",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Greater Dayton, Ohio region",
    href: null,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "We aim to reply within 1 business day",
    href: null,
  },
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 1000));
    console.log("Contact form submitted:", formData);
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <h2 className="text-xl font-bold text-[#0a1628] mb-6">Contact Details</h2>
            <div className="space-y-4 mb-10">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9]/10 shrink-0">
                    <Icon className="w-5 h-5 text-[#0ea5e9]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="text-[#0a1628] font-medium hover:text-[#0ea5e9] transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-[#0a1628] font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick links */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
              <h3 className="font-semibold text-[#0a1628] mb-4 text-sm">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { href: "/request", label: "Submit a Service Request" },
                  { href: "/providers#join", label: "Join as a Provider" },
                  { href: "/property-managers", label: "For Property Managers" },
                ].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    className="flex items-center gap-2 text-sm text-[#0ea5e9] hover:text-[#0284c7] font-medium"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h2 className="text-xl font-bold text-[#0a1628] mb-6">Send a Message</h2>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-[#0a1628]">Message Sent</h3>
                <p className="text-slate-600 max-w-sm">
                  Thanks for reaching out. We&apos;ll get back to you as soon as possible.
                </p>
                <CTAButton onClick={() => setIsSuccess(false)} variant="outline" size="sm">
                  Send Another
                </CTAButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#0a1628] mb-1.5">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0a1628] mb-1.5">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-[#0a1628] mb-1.5">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400 transition-colors"
                  >
                    <option value="">Select subject…</option>
                    <option value="general">General Question</option>
                    <option value="service">Service Request Help</option>
                    <option value="provider">Provider Inquiry</option>
                    <option value="property-manager">Property Manager Inquiry</option>
                    <option value="partnership">Partnership / Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#0a1628] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind…"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400 transition-colors resize-none"
                  />
                </div>
                <CTAButton type="submit" size="lg" fullWidth disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Send Message"
                  )}
                </CTAButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
