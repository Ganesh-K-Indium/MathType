"use client";

interface TimerBarProps {
  timeRemaining: number;
  totalSeconds: number;
}

export default function TimerBar({ timeRemaining, totalSeconds }: TimerBarProps) {
  const pct = (timeRemaining / totalSeconds) * 100;
  const isLow = timeRemaining <= 10;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-bg-surface">
      <div
        className={`h-full transition-all duration-1000 ease-linear ${
          isLow ? "bg-amber-400" : "bg-accent"
        }`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
