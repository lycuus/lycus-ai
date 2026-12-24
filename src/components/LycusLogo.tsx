interface LycusLogoProps {
  size?: number;
  rounded?: "xl" | "full";
  priority?: boolean;
  className?: string;
}

export function LycusLogo({
  size = 36,
  rounded = "xl",
  priority = false,
  className = "",
}: LycusLogoProps) {
  const radiusClass = rounded === "full" ? "rounded-full" : "rounded-xl";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-emerald-accent/35 bg-[#08130d]/90 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${radiusClass} ${className}`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/lycuspay-logo.png"
        alt="Logo AI Lycus"
        width={size - 4}
        height={size - 4}
        fetchPriority={priority ? "high" : undefined}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
