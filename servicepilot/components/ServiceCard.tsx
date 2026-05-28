import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href = "/request",
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0ea5e9]/40 hover:-translate-y-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0ea5e9]"
      aria-label={`${title} — request this service`}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9]/10 group-hover:bg-[#0ea5e9]/20 transition-colors">
        <Icon className="w-5 h-5 text-[#0ea5e9]" strokeWidth={1.8} />
      </div>
      <div>
        <h3 className="font-semibold text-[#0a1628] text-sm mb-0.5 group-hover:text-[#0ea5e9] transition-colors">
          {title}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}
