"use client";

interface StreakDotsProps {
  dots: boolean[];
  draining: boolean;
}

export default function StreakDots({ dots, draining }: StreakDotsProps) {
  return (
    <div className="flex gap-2 items-center justify-center" aria-hidden="true">
      {dots.map((filled, i) => (
        <span
          key={i}
          className={[
            "w-2 h-2 rounded-full block",
            filled
              ? draining
                ? "bg-accent animate-drain-dot"
                : "bg-accent animate-fill-dot"
              : "border border-muted",
          ].join(" ")}
          style={
            draining && filled
              ? { animationDelay: `${i * 30}ms` }
              : undefined
          }
        />
      ))}
    </div>
  );
}
