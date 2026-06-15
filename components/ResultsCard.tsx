"use client";

import type { RoundResult } from "@/types/game";

interface ResultsCardProps {
  result: RoundResult;
  highScore: number;
  lastScore: number;
  isNewBest: boolean;
  onRetry: () => void;
  onHome: () => void;
}

export default function ResultsCard({
  result,
  highScore,
  lastScore,
  isNewBest,
  onRetry,
  onHome,
}: ResultsCardProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center gap-8"
    >
      <div className="flex flex-col items-center gap-1">
        <span className="text-[13px] font-sans uppercase tracking-widest text-muted">
          score
        </span>
        <div className="flex items-baseline gap-3">
          <span className="font-mono font-medium text-[96px] leading-none text-text-warm tabular-nums">
            {result.score}
          </span>
          {isNewBest && (
            <span className="text-[13px] font-sans uppercase tracking-widest text-accent border border-accent px-2 py-0.5 rounded">
              new best
            </span>
          )}
        </div>
        {result.score !== result.correct && (
          <span className="text-[13px] font-sans text-muted">
            {result.correct} solved · combo bonus applied
          </span>
        )}
        {lastScore > 0 && !isNewBest && (
          <span className="text-[13px] font-sans text-muted">
            last round: {lastScore}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-8 text-center">
        <Stat label="accuracy" value={`${result.accuracy}%`} />
        <Stat label="best streak" value={String(result.bestStreak)} />
        <Stat label="spm" value={result.spm.toFixed(1)} />
      </div>

      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={onHome}
          className="px-6 py-3 border border-muted text-muted font-mono font-medium text-[16px] rounded hover:border-text-warm hover:text-text-warm transition-colors"
        >
          home
        </button>
        <button
          onClick={onRetry}
          className="px-8 py-3 bg-accent text-bg-base font-mono font-medium text-[16px] rounded hover:opacity-90 transition-opacity"
        >
          retry
        </button>
      </div>

      {highScore > 0 && (
        <span className="text-[13px] font-sans text-muted">
          all-time best: {highScore}
        </span>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-[13px] font-sans uppercase tracking-widest text-muted">
        {label}
      </span>
      <span className="font-mono font-medium text-[32px] leading-none text-text-warm tabular-nums">
        {value}
      </span>
    </div>
  );
}
