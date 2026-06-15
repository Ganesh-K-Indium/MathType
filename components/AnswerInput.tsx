"use client";

import { useEffect, useRef, useState } from "react";

interface AnswerInputProps {
  answer: number;
  onCorrect: () => void;
  onWrong: () => void;
  flash: "correct" | "wrong" | null;
}

export default function AnswerInput({
  answer,
  onCorrect,
  onWrong,
  flash,
}: AnswerInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue("");
    inputRef.current?.focus();
  }, [answer]);

  useEffect(() => {
    if (flash === "wrong") {
      setValue("");
    }
  }, [flash]);

  useEffect(() => {
    function refocus() {
      inputRef.current?.focus();
    }
    document.addEventListener("click", refocus);
    return () => document.removeEventListener("click", refocus);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    const cleaned = raw.replace(/[^0-9]/g, "");
    setValue(cleaned);

    if (cleaned === "") return;

    const answerStr = String(answer);

    if (cleaned === answerStr) {
      onCorrect();
      return;
    }

    // Fire wrong as soon as the typed value can't possibly become the answer
    if (!answerStr.startsWith(cleaned)) {
      onWrong();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Tab" || e.key === "Enter") {
      e.preventDefault();
      setValue("");
    }
  }

  const borderClass =
    flash === "wrong" ? "border-error" : "border-muted focus:border-accent";

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      value={value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      aria-label="Answer input"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      className={`text-[48px] font-mono text-center bg-transparent border-0 border-b-2 ${borderClass} focus:outline-none w-48 transition-colors duration-150 text-text-warm caret-accent`}
    />
  );
}
