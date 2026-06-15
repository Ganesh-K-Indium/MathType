"use client";

import type { TimeDuration } from "@/lib/storage";

const DURATIONS: TimeDuration[] = [15, 30, 60, 120];

interface StartScreenProps {
  highScore: number;
  duration: TimeDuration;
  onDurationChange: (d: TimeDuration) => void;
  onStart: () => void;
}

export default function StartScreen({
  highScore,
  duration,
  onDurationChange,
  onStart,
}: StartScreenProps) {
  return (
    <div className="flex flex-col items-center gap-8 select-none">
      <div className="flex flex-col items-center gap-3">
        <h1 className="font-mono font-medium text-[64px] leading-none text-accent tracking-tight">
          mathtype
        </h1>
        <p className="text-[13px] font-sans uppercase tracking-widest text-muted">
          how fast can you think?
        </p>
      </div>

      {/* Time selector */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-sans uppercase tracking-widest text-muted">
          time
        </span>
        <div className="flex gap-2">
          {DURATIONS.map((d) => (
            <button
              key={d}
              onClick={() => onDurationChange(d)}
              className={`px-4 py-1.5 rounded font-mono text-[14px] transition-colors ${
                d === duration
                  ? "bg-accent text-bg-base"
                  : "text-muted hover:text-text-warm border border-muted hover:border-text-warm"
              }`}
            >
              {d}s
            </button>
          ))}
        </div>
      </div>

      <div className="opacity-30" aria-hidden="true">
        <span className="font-mono font-medium text-[48px] text-text-warm tabular-nums">
          47 + 28
        </span>
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          onClick={onStart}
          className="px-10 py-3 bg-accent text-bg-base font-mono font-medium text-[16px] rounded hover:opacity-90 transition-opacity"
        >
          start
        </button>
        <p className="text-[13px] font-sans uppercase tracking-widest text-muted">
          or press any key
        </p>
        {highScore > 0 && (
          <p className="text-[13px] font-sans text-muted">
            all-time best:{" "}
            <span className="text-text-warm">{highScore}</span>
          </p>
        )}
      </div>
    </div>
  );
}
