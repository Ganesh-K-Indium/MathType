"use client";

interface LevelUpOverlayProps {
  tier: string;
  animKey: number;
}

export default function LevelUpOverlay({ tier, animKey }: LevelUpOverlayProps) {
  return (
    <div
      key={animKey}
      className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none"
    >
      <div className="flex flex-col items-center gap-1 animate-level-up">
        <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-muted">
          level up
        </span>
        <span className="text-[40px] font-mono font-medium text-accent leading-none tracking-tight">
          {tier}
        </span>
      </div>
    </div>
  );
}
