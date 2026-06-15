"use client";

import { useEffect, useRef, useState } from "react";
import NumPad from "./NumPad";

interface AnswerInputProps {
  answer: number;
  onCorrect: () => void;
  onWrong: () => void;
  flash: "correct" | "wrong" | null;
  resetKey: number; // increments each new problem — resets value without remounting
}

export default function AnswerInput({
  answer,
  onCorrect,
  onWrong,
  flash,
  resetKey,
}: AnswerInputProps) {
  const [value, setValue] = useState("");
  const [activeKey, setActiveKey] = useState<string | null>(null);

  // Ref keeps value accessible in event listeners without stale closure
  const valueRef = useRef("");

  function updateValue(next: string) {
    valueRef.current = next;
    setValue(next);
  }

  // Reset value on new problem (component stays mounted → activeKey preserved until keyup)
  useEffect(() => {
    updateValue("");
  }, [resetKey]);

  // Clear value on wrong flash
  useEffect(() => {
    if (flash === "wrong") updateValue("");
  }, [flash]);

  function check(next: string) {
    updateValue(next);
    if (next === "") return;
    const answerStr = String(answer);
    if (next === answerStr) { onCorrect(); return; }
    if (!answerStr.startsWith(next)) onWrong();
  }

  function appendDigit(d: string) {
    check(valueRef.current + d);
  }

  function deleteLastDigit() {
    updateValue(valueRef.current.slice(0, -1));
  }

  // Keyboard input + numpad highlight
  useEffect(() => {
    function onDown(e: KeyboardEvent) {
      if (/^[0-9]$/.test(e.key)) {
        setActiveKey(e.key);
        check(valueRef.current + e.key);
      } else if (e.key === "Backspace") {
        setActiveKey("backspace");
        updateValue(valueRef.current.slice(0, -1));
      } else if (e.key === "Tab" || e.key === "Enter") {
        e.preventDefault();
        setActiveKey("skip");
        updateValue("");
      }
    }

    function onUp(e: KeyboardEvent) {
      if (
        /^[0-9]$/.test(e.key) ||
        e.key === "Backspace" ||
        e.key === "Tab" ||
        e.key === "Enter"
      ) {
        setActiveKey(null);
      }
    }

    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [answer, onCorrect, onWrong]); // eslint-disable-line react-hooks/exhaustive-deps

  const displayColor =
    flash === "correct"
      ? "text-accent border-accent"
      : flash === "wrong"
      ? "text-error border-error"
      : "text-text-warm border-muted";

  const shakeClass = flash === "wrong" ? "animate-shake" : "";

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        aria-label="Current answer"
        aria-live="polite"
        className={`font-mono tabular-nums text-[40px] sm:text-[48px] text-center border-b-2 w-40 sm:w-48 pb-1 transition-colors duration-100 min-h-[56px] ${displayColor} ${shakeClass}`}
      >
        {value || <span className="opacity-0">0</span>}
      </div>

      <NumPad
        onDigit={appendDigit}
        onDelete={deleteLastDigit}
        onSkip={() => updateValue("")}
        activeKey={activeKey}
      />
    </div>
  );
}
