export type GamePhase = "idle" | "playing" | "finished";

export type Operation = "add" | "subtract" | "multiply" | "divide" | "chained";

export interface Problem {
  display: string;
  answer: number;
  operation: Operation;
}

export interface SessionStats {
  correct: number;
  incorrect: number;
  bestStreak: number;
  currentStreak: number;
  startTime: number;
}

export interface GameState {
  phase: GamePhase;
  timeRemaining: number;
  problem: Problem | null;
  stats: SessionStats;
  flash: "correct" | "wrong" | null;
  streakDots: boolean[];
  score: number;
  levelUpTier: string | null;
}

export type GameAction =
  | { type: "START_GAME"; duration: number }
  | { type: "TICK" }
  | { type: "ANSWER_CORRECT" }
  | { type: "ANSWER_WRONG" }
  | { type: "CLEAR_FLASH" }
  | { type: "CLEAR_LEVEL_UP" }
  | { type: "FINISH_GAME" }
  | { type: "GO_HOME" };

export interface RoundResult {
  correct: number;
  score: number;
  incorrect: number;
  accuracy: number;
  spm: number;
  bestStreak: number;
}

export interface LifetimeStats {
  totalCorrect: number;
  totalAttempted: number;
}
