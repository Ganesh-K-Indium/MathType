import type { LifetimeStats } from "@/types/game";

const isBrowser = typeof window !== "undefined";

export function getHighScore(): number {
  if (!isBrowser) return 0;
  return parseInt(localStorage.getItem("mathtype_highscore") ?? "0", 10);
}

export function setHighScore(n: number): void {
  if (!isBrowser) return;
  localStorage.setItem("mathtype_highscore", String(n));
}

export function getLastScore(): number {
  if (!isBrowser) return 0;
  return parseInt(localStorage.getItem("mathtype_lastscore") ?? "0", 10);
}

export function setLastScore(n: number): void {
  if (!isBrowser) return;
  localStorage.setItem("mathtype_lastscore", String(n));
}

export function getLifetimeStats(): LifetimeStats {
  if (!isBrowser) return { totalCorrect: 0, totalAttempted: 0 };
  try {
    const raw = localStorage.getItem("mathtype_lifetime");
    if (!raw) return { totalCorrect: 0, totalAttempted: 0 };
    return JSON.parse(raw) as LifetimeStats;
  } catch {
    return { totalCorrect: 0, totalAttempted: 0 };
  }
}

export function updateLifetimeStats(correct: number, attempted: number): void {
  if (!isBrowser) return;
  const current = getLifetimeStats();
  const updated: LifetimeStats = {
    totalCorrect: current.totalCorrect + correct,
    totalAttempted: current.totalAttempted + attempted,
  };
  localStorage.setItem("mathtype_lifetime", JSON.stringify(updated));
}

const VALID_DURATIONS = [15, 30, 60, 120] as const;
export type TimeDuration = (typeof VALID_DURATIONS)[number];

export function getTimeDuration(): TimeDuration {
  if (!isBrowser) return 60;
  const raw = parseInt(localStorage.getItem("mathtype_duration") ?? "60", 10);
  return (VALID_DURATIONS as readonly number[]).includes(raw)
    ? (raw as TimeDuration)
    : 60;
}

export function setTimeDuration(d: TimeDuration): void {
  if (!isBrowser) return;
  localStorage.setItem("mathtype_duration", String(d));
}

export function getThemePreference(): "dark" | "light" {
  if (!isBrowser) return "dark";
  return (localStorage.getItem("mathtype_theme") as "dark" | "light") ?? "dark";
}

export function setThemePreference(theme: "dark" | "light"): void {
  if (!isBrowser) return;
  localStorage.setItem("mathtype_theme", theme);
}
