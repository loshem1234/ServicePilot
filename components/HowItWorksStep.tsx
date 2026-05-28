interface HowItWorksStepProps {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export default function HowItWorksStep({
  step,
  title,
  description,
  isLast = false,
}: HowItWorksStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
      {/* Connector line between steps (desktop only) */}
      {!isLast && (
        <div
          className="hidden md:block absolute top-6 left-[calc(50%+2rem)] right-0 h-px bg-gradient-to-r from-[#0ea5e9]/40 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Step number badge */}
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0ea5e9] text-white font-bold text-lg shadow-lg shadow-sky-500/30 mb-4 shrink-0">
        {step}
      </div>

      <h3 className="text-lg font-semibold text-[#0a1628] mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm md:text-base">{description}</p>
    </div>
  );
}
