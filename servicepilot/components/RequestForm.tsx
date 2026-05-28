"use client";

import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import CTAButton from "./CTAButton";

// Service categories for the dropdown
const SERVICE_CATEGORIES = [
  "Handyman / General Repairs",
  "Painting (Interior)",
  "Painting (Exterior)",
  "Flooring Installation / Repair",
  "Rental Turnover / Move-Out",
  "Deep Cleaning",
  "Remodeling / Renovation",
  "Kitchen or Bathroom Remodel",
  "Plumbing",
  "HVAC / Heating & Cooling",
  "Electrical",
  "Landscaping / Yard Work",
  "Roofing",
  "Pressure Washing",
  "Emergency Repair",
  "Other",
];

const URGENCY_OPTIONS = [
  { value: "emergency", label: "Emergency — within 24 hours" },
  { value: "urgent", label: "Urgent — within a few days" },
  { value: "soon", label: "Soon — within 1–2 weeks" },
  { value: "flexible", label: "Flexible — no rush" },
];

const BUDGET_RANGES = [
  "Under $200",
  "$200 – $500",
  "$500 – $1,000",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "Over $15,000",
  "Not sure yet",
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  serviceCategory: string;
  description: string;
  urgency: string;
  timeline: string;
  budget: string;
  hasPhotos: string;
}

const emptyForm: FormData = {
  name: "",
  phone: "",
  email: "",
  address: "",
  serviceCategory: "",
  description: "",
  urgency: "",
  timeline: "",
  budget: "",
  hasPhotos: "",
};

export default function RequestForm() {
  const [formData, setFormData] = useState<FormData>(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.address.trim()) newErrors.address = "Address or city is required";
    if (!formData.serviceCategory) newErrors.serviceCategory = "Please select a service type";
    if (!formData.description.trim()) newErrors.description = "Please describe your project";
    if (!formData.urgency) newErrors.urgency = "Please select urgency";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    /**
     * TODO: NEXT INTEGRATIONS
     * ============================================================
     * 1. SUPABASE — Save lead to `service_requests` table:
     *    const { data, error } = await supabase
     *      .from('service_requests')
     *      .insert([{ ...formData, submitted_at: new Date().toISOString(), status: 'new' }]);
     *
     * 2. N8N WORKFLOW — Trigger automation webhook:
     *    await fetch(process.env.N8N_WEBHOOK_URL!, {
     *      method: 'POST',
     *      headers: { 'Content-Type': 'application/json' },
     *      body: JSON.stringify(formData),
     *    });
     *
     * 3. TWILIO — Send SMS confirmation to customer:
     *    Trigger via n8n or Twilio REST API with formData.phone
     *
     * 4. EMAIL AUTOMATION — Send confirmation email to customer:
     *    Use SendGrid / Resend / Mailgun triggered from n8n
     *
     * 5. OPENROUTER / AI SCORING — Score lead urgency and
     *    extract structured scope details using LLM:
     *    const score = await scoreLeadWithAI(formData.description, formData.urgency);
     *
     * 6. PROVIDER ROUTING — Match and notify the right provider:
     *    const provider = await matchProvider(formData.serviceCategory, formData.address);
     *    await notifyProvider(provider, formData);
     * ============================================================
     */

    // Simulate async submission delay for now
    await new Promise((res) => setTimeout(res, 1200));

    // Log locally until backend is connected
    console.log("Service request submitted:", {
      ...formData,
      submitted_at: new Date().toISOString(),
    });

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData(emptyForm);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-14 px-6 gap-5">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-[#0a1628]">Request Received</h2>
        <p className="text-slate-600 max-w-md leading-relaxed">
          ServicePilot has received your request and will review the details for routing.
          Expect to hear back within a short time — we&apos;ll match you with the right
          provider for your project.
        </p>
        <CTAButton
          onClick={() => setIsSuccess(false)}
          variant="outline"
          size="md"
        >
          Submit Another Request
        </CTAButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          label="Your Name"
          name="name"
          type="text"
          placeholder="Jane Smith"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <FormField
          label="Phone Number"
          name="phone"
          type="tel"
          placeholder="(555) 123-4567"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
      </div>

      {/* Email */}
      <FormField
        label="Email Address"
        name="email"
        type="email"
        placeholder="jane@example.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      {/* Address */}
      <FormField
        label="Property Address or City"
        name="address"
        type="text"
        placeholder="123 Main St, Dayton OH  —  or just: Kettering, OH"
        value={formData.address}
        onChange={handleChange}
        error={errors.address}
        required
      />

      {/* Service Category */}
      <div>
        <label htmlFor="serviceCategory" className="block text-sm font-medium text-[#0a1628] mb-1.5">
          Service Type <span className="text-red-500">*</span>
        </label>
        <select
          id="serviceCategory"
          name="serviceCategory"
          value={formData.serviceCategory}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] ${
            errors.serviceCategory
              ? "border-red-400 bg-red-50"
              : "border-slate-300 hover:border-slate-400"
          }`}
          aria-describedby={errors.serviceCategory ? "serviceCategory-error" : undefined}
        >
          <option value="">Select a service type…</option>
          {SERVICE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {errors.serviceCategory && (
          <p id="serviceCategory-error" className="mt-1 text-xs text-red-500" role="alert">
            {errors.serviceCategory}
          </p>
        )}
      </div>

      {/* Project Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-[#0a1628] mb-1.5">
          Project Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          placeholder="Describe what needs to be done. Include as much detail as you can — scope, condition, materials, special requirements, etc."
          value={formData.description}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] resize-none ${
            errors.description
              ? "border-red-400 bg-red-50"
              : "border-slate-300 hover:border-slate-400"
          }`}
          aria-describedby={errors.description ? "description-error" : undefined}
        />
        {errors.description && (
          <p id="description-error" className="mt-1 text-xs text-red-500" role="alert">
            {errors.description}
          </p>
        )}
      </div>

      {/* Urgency & Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Urgency */}
        <div>
          <label htmlFor="urgency" className="block text-sm font-medium text-[#0a1628] mb-1.5">
            Urgency <span className="text-red-500">*</span>
          </label>
          <select
            id="urgency"
            name="urgency"
            value={formData.urgency}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] ${
              errors.urgency
                ? "border-red-400 bg-red-50"
                : "border-slate-300 hover:border-slate-400"
            }`}
            aria-describedby={errors.urgency ? "urgency-error" : undefined}
          >
            <option value="">Select urgency…</option>
            {URGENCY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.urgency && (
            <p id="urgency-error" className="mt-1 text-xs text-red-500" role="alert">
              {errors.urgency}
            </p>
          )}
        </div>

        {/* Budget */}
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-[#0a1628] mb-1.5">
            Approximate Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400"
          >
            <option value="">Select range…</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Ideal Timeline */}
      <FormField
        label="Ideal Start Date or Timeline"
        name="timeline"
        type="text"
        placeholder="e.g. End of June, ASAP, Before July 4th"
        value={formData.timeline}
        onChange={handleChange}
      />

      {/* Photos */}
      <div>
        <label htmlFor="hasPhotos" className="block text-sm font-medium text-[#0a1628] mb-1.5">
          Do you have photos of the project?
        </label>
        <select
          id="hasPhotos"
          name="hasPhotos"
          value={formData.hasPhotos}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] hover:border-slate-400"
        >
          <option value="">Select…</option>
          <option value="yes_ready">Yes — I can share them</option>
          <option value="yes_later">Yes — I can take some</option>
          <option value="no">No photos available</option>
        </select>
        <p className="mt-1.5 text-xs text-slate-500">
          Photos help us scope the project accurately. You can share them after we reach out.
        </p>
      </div>

      {/* Submit */}
      <div className="pt-2">
        <CTAButton
          type="submit"
          size="lg"
          fullWidth
          disabled={isSubmitting}
          className="text-base"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting…
            </>
          ) : (
            "Submit Service Request"
          )}
        </CTAButton>
        <p className="mt-3 text-xs text-slate-500 text-center">
          No commitment required. ServicePilot will review your request and reach out with next steps.
        </p>
      </div>
    </form>
  );
}

// Reusable text input field
interface FormFieldProps {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
}

function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  error,
  required,
}: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-[#0a1628] mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={
          name === "email" ? "email" :
          name === "phone" ? "tel" :
          name === "name" ? "name" :
          name === "address" ? "street-address" :
          undefined
        }
        className={`w-full px-4 py-3 rounded-xl border text-sm bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/50 focus:border-[#0ea5e9] ${
          error
            ? "border-red-400 bg-red-50"
            : "border-slate-300 hover:border-slate-400"
        }`}
        aria-describedby={error ? `${name}-error` : undefined}
        required={required}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
