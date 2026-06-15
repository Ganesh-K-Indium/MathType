"use client";

interface ProblemDisplayProps {
  display: string;
  flash: "correct" | "wrong" | null;
  problemKey: number;
}

export default function ProblemDisplay({
  display,
  flash,
  problemKey,
}: ProblemDisplayProps) {
  const colorClass =
    flash === "correct"
      ? "text-accent"
      : flash === "wrong"
      ? "text-error"
      : "text-text-warm";

  const shakeClass = flash === "wrong" ? "animate-shake" : "";

  return (
    <div
      key={problemKey}
      className={`font-mono font-medium tabular-nums text-[48px] sm:text-[60px] lg:text-[72px] leading-none select-none transition-colors duration-100 animate-slide-in-right ${colorClass} ${shakeClass}`}
      aria-live="polite"
      aria-label={`Problem: ${display}`}
    >
      {display}
    </div>
  );
}
