import { LucideIcon } from "lucide-react";

interface TrustCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function TrustCard({ icon: Icon, title, description }: TrustCardProps) {
  return (
    <div className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#0ea5e9]/30 transition-all duration-200">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#0ea5e9]/10 shrink-0">
        <Icon className="w-5 h-5 text-[#0ea5e9]" strokeWidth={1.8} />
      </div>
      <div>
        <h3 className="font-semibold text-[#0a1628] text-sm mb-1">{title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
