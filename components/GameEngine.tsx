"use client";

import { useReducer, useEffect, useRef, useCallback, useState } from "react";
import type { GameState, GameAction, RoundResult } from "@/types/game";
import { generateProblem } from "@/lib/problems";
import {
  getHighScore,
  setHighScore,
  getLastScore,
  setLastScore,
  updateLifetimeStats,
  getTimeDuration,
  setTimeDuration,
  type TimeDuration,
} from "@/lib/storage";
import TimerBar from "./TimerBar";
import ProblemDisplay from "./ProblemDisplay";
import AnswerInput from "./AnswerInput";
import StreakDots from "./StreakDots";
import ResultsCard from "./ResultsCard";
import StartScreen from "./StartScreen";
import LevelUpOverlay from "./LevelUpOverlay";

const STREAK_DOT_COUNT = 10;

const TIER_THRESHOLDS: Record<number, string> = {
  5: "warming up",
  10: "on fire",
  20: "blazing",
  30: "unstoppable",
  40: "legendary",
};

function getMultiplier(streak: number): number {
  if (streak >= 10) return 3;
  if (streak >= 5) return 2;
  return 1;
}

function initialState(): GameState {
  return {
    phase: "idle",
    timeRemaining: 60,
    problem: null,
    stats: {
      correct: 0,
      incorrect: 0,
      bestStreak: 0,
      currentStreak: 0,
      startTime: 0,
    },
    flash: null,
    streakDots: Array(STREAK_DOT_COUNT).fill(false),
    score: 0,
    levelUpTier: null,
  };
}

function reducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "START_GAME": {
      return {
        ...state,
        phase: "playing",
        timeRemaining: action.duration,
        problem: generateProblem(0),
        stats: {
          correct: 0,
          incorrect: 0,
          bestStreak: 0,
          currentStreak: 0,
          startTime: Date.now(),
        },
        flash: null,
        streakDots: Array(STREAK_DOT_COUNT).fill(false),
        score: 0,
        levelUpTier: null,
      };
    }

    case "TICK": {
      const next = state.timeRemaining - 1;
      if (next <= 0) {
        return { ...state, timeRemaining: 0, phase: "finished", levelUpTier: null };
      }
      return { ...state, timeRemaining: next };
    }

    case "ANSWER_CORRECT": {
      const newCorrect = state.stats.correct + 1;
      const newStreak = state.stats.currentStreak + 1;
      const newBest = Math.max(state.stats.bestStreak, newStreak);
      const multiplier = getMultiplier(newStreak);
      const newScore = state.score + multiplier;
      const levelUpTier = TIER_THRESHOLDS[newCorrect] ?? null;

      const dotIndex = (newStreak - 1) % STREAK_DOT_COUNT;
      const newDots = [...state.streakDots];
      newDots[dotIndex] = true;

      return {
        ...state,
        flash: "correct",
        score: newScore,
        levelUpTier,
        stats: {
          ...state.stats,
          correct: newCorrect,
          currentStreak: newStreak,
          bestStreak: newBest,
        },
        streakDots: newDots,
        problem: generateProblem(newCorrect),
      };
    }

    case "ANSWER_WRONG": {
      return {
        ...state,
        flash: "wrong",
        stats: {
          ...state.stats,
          incorrect: state.stats.incorrect + 1,
          currentStreak: 0,
        },
        streakDots: Array(STREAK_DOT_COUNT).fill(false),
      };
    }

    case "CLEAR_FLASH": {
      return { ...state, flash: null };
    }

    case "CLEAR_LEVEL_UP": {
      return { ...state, levelUpTier: null };
    }

    case "FINISH_GAME": {
      return { ...state, phase: "finished" };
    }

    case "GO_HOME": {
      return initialState();
    }

    default:
      return state;
  }
}

function computeResult(state: GameState): RoundResult {
  const { correct, incorrect, bestStreak, startTime } = state.stats;
  const total = correct + incorrect;
  const accuracy = total === 0 ? 100 : Math.round((correct / total) * 100);
  const elapsed = (Date.now() - startTime) / 1000 / 60;
  const spm = elapsed > 0 ? correct / elapsed : 0;
  return { correct, score: state.score, incorrect, accuracy, spm, bestStreak };
}

export default function GameEngine() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const levelUpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [highScore, setHighScoreState] = useState(0);
  const [lastScore, setLastScoreState] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);
  const [draining, setDraining] = useState(false);
  const [levelUpKey, setLevelUpKey] = useState(0);
  const [scoreKey, setScoreKey] = useState(0);
  const [duration, setDurationState] = useState<TimeDuration>(60);
  const resultRef = useRef<RoundResult | null>(null);

  useEffect(() => {
    setHighScoreState(getHighScore());
    setLastScoreState(getLastScore());
    setDurationState(getTimeDuration());
  }, []);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (state.phase === "playing") {
      intervalRef.current = setInterval(() => {
        dispatch({ type: "TICK" });
      }, 1000);
    } else {
      stopInterval();
    }
    return stopInterval;
  }, [state.phase, stopInterval]);

  useEffect(() => {
    if (state.phase === "finished") {
      const result = computeResult(state);
      resultRef.current = result;
      const hs = getHighScore();
      const newBest = result.score > hs;
      if (newBest) {
        setHighScore(result.score);
        setHighScoreState(result.score);
      }
      setIsNewBest(newBest);
      setLastScore(result.score);
      setLastScoreState(result.score);
      updateLifetimeStats(result.correct, result.correct + result.incorrect);
    }
  }, [state.phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state.flash) {
      if (state.flash === "wrong") {
        setDraining(true);
        setTimeout(() => setDraining(false), 400);
      } else if (state.flash === "correct") {
        setScoreKey((k) => k + 1);
      }
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
      flashTimerRef.current = setTimeout(() => {
        dispatch({ type: "CLEAR_FLASH" });
      }, state.flash === "correct" ? 100 : 350);
    }
    return () => {
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, [state.flash]);

  useEffect(() => {
    if (state.levelUpTier) {
      setLevelUpKey((k) => k + 1);
      if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
      levelUpTimerRef.current = setTimeout(() => {
        dispatch({ type: "CLEAR_LEVEL_UP" });
      }, 1600);
    }
    return () => {
      if (levelUpTimerRef.current) clearTimeout(levelUpTimerRef.current);
    };
  }, [state.levelUpTier]);

  const startGame = useCallback(() => {
    dispatch({ type: "START_GAME", duration });
  }, [duration]);

  const handleDurationChange = useCallback((d: TimeDuration) => {
    setDurationState(d);
    setTimeDuration(d);
  }, []);

  const goHome = useCallback(() => {
    dispatch({ type: "GO_HOME" });
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (state.phase === "idle") {
        if (e.key.length === 1 || e.key === "Enter" || e.key === " ") {
          startGame();
        }
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [state.phase, startGame]);

  const handleCorrect = useCallback(() => {
    dispatch({ type: "ANSWER_CORRECT" });
  }, []);

  const handleWrong = useCallback(() => {
    dispatch({ type: "ANSWER_WRONG" });
  }, []);

  const multiplier = getMultiplier(state.stats.currentStreak);
  const isDanger = state.phase === "playing" && state.timeRemaining <= 10;

  return (
    <div className="flex flex-col min-h-screen bg-bg-base dark:bg-bg-base text-text-warm relative overflow-hidden">
      {/* Danger vignette */}
      {isDanger && (
        <div
          className="fixed inset-0 z-20 pointer-events-none animate-danger-pulse"
          style={{
            boxShadow: "inset 0 0 100px 30px rgba(255, 92, 92, 0.2)",
          }}
        />
      )}

      {state.phase === "playing" && (
        <TimerBar timeRemaining={state.timeRemaining} totalSeconds={duration} />
      )}

      {/* Level-up overlay — only during active play */}
      {state.phase === "playing" && state.levelUpTier && (
        <LevelUpOverlay tier={state.levelUpTier} animKey={levelUpKey} />
      )}

      {/* Home button — playing and finished */}
      {(state.phase === "playing" || state.phase === "finished") && (
        <button
          onClick={goHome}
          className="fixed top-4 left-4 z-50 text-[13px] font-sans uppercase tracking-widest text-muted hover:text-text-warm transition-colors"
          aria-label="Return to home screen"
        >
          ← home
        </button>
      )}

      {/* HUD */}
      {state.phase === "playing" && (
        <div className="fixed top-4 left-0 right-0 flex justify-center z-40">
          <div className="flex items-center gap-6">
            <span className="text-[13px] font-sans uppercase tracking-widest text-muted">
              score{" "}
              <span
                key={scoreKey}
                className="text-text-warm font-mono animate-score-pop inline-block"
              >
                {state.score}
              </span>
            </span>
            {multiplier > 1 && (
              <span
                key={`mult-${multiplier}`}
                className="text-[13px] font-mono text-accent border border-accent px-1.5 py-0.5 rounded animate-multiplier-in"
              >
                ×{multiplier}
              </span>
            )}
            <span
              className={`text-[13px] font-mono uppercase tracking-widest ${
                isDanger ? "text-error" : "text-muted"
              }`}
            >
              {state.timeRemaining}s
            </span>
          </div>
        </div>
      )}

      <div className="flex flex-col items-center justify-center flex-1 gap-6 sm:gap-10 px-4 py-20 sm:py-16 overflow-y-auto">
        {state.phase === "idle" && (
          <StartScreen
            highScore={highScore}
            duration={duration}
            onDurationChange={handleDurationChange}
            onStart={startGame}
          />
        )}

        {state.phase === "playing" && state.problem && (
          <>
            <ProblemDisplay
              display={state.problem.display}
              flash={state.flash}
              problemKey={state.stats.correct}
            />
            <AnswerInput
              resetKey={state.stats.correct}
              answer={state.problem.answer}
              onCorrect={handleCorrect}
              onWrong={handleWrong}
              flash={state.flash}
            />
            <StreakDots dots={state.streakDots} draining={draining} />
          </>
        )}

        {state.phase === "finished" && resultRef.current && (
          <ResultsCard
            result={resultRef.current}
            highScore={highScore}
            lastScore={lastScore}
            isNewBest={isNewBest}
            onRetry={startGame}
            onHome={goHome}
          />
        )}
      </div>
    </div>
  );
}
