"use client";

interface NumPadProps {
  onDigit: (d: string) => void;
  onDelete: () => void;
  onSkip: () => void;
  activeKey: string | null;
}

const ROWS = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  ["backspace", "0", "skip"],
];

const LABELS: Record<string, string> = {
  backspace: "⌫",
  skip: "→",
};

export default function NumPad({
  onDigit,
  onDelete,
  onSkip,
  activeKey,
}: NumPadProps) {
  function handleKey(key: string) {
    if (key === "backspace") onDelete();
    else if (key === "skip") onSkip();
    else onDigit(key);
  }

  return (
    <div className="grid gap-2 mt-2" style={{ gridTemplateRows: "repeat(4,1fr)" }}>
      {ROWS.map((row, ri) => (
        <div key={ri} className="flex gap-2 justify-center">
          {row.map((key) => {
            const isActive = activeKey === key;
            const isAction = key === "backspace" || key === "skip";
            return (
              <button
                key={key}
                onPointerDown={(e) => {
                  e.preventDefault(); // prevent focus steal
                  handleKey(key);
                }}
                aria-label={LABELS[key] ?? key}
                className={[
                  "w-16 h-14 sm:w-20 sm:h-16 rounded-lg font-mono text-[22px] sm:text-[26px] font-medium select-none transition-all duration-75",
                  isActive
                    ? "bg-accent text-bg-base scale-95"
                    : isAction
                    ? "bg-bg-surface text-muted border border-muted hover:text-text-warm hover:border-text-warm active:bg-accent active:text-bg-base active:scale-95"
                    : "bg-bg-surface text-text-warm border border-muted hover:border-accent hover:text-accent active:bg-accent active:text-bg-base active:scale-95",
                ].join(" ")}
              >
                {LABELS[key] ?? key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
