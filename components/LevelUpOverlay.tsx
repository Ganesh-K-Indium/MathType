"use client";

interface LevelUpOverlayProps {
  tier: string;
  animKey: number;
}

export default function LevelUpOverlay({ tier, animKey }: LevelUpOverlayProps) {
  return (
    <div
      key={animKey}
      className="fixed top-14 left-0 right-0 flex justify-center z-30 pointer-events-none"
    >
      <div className="flex flex-col items-center gap-0.5 animate-level-up">
        <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-muted">
          level up
        </span>
        <span className="text-[22px] font-mono font-medium text-accent leading-none tracking-tight">
          {tier}
        </span>
      </div>
    </div>
  );
}
