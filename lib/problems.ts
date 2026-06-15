import type { Problem } from "@/types/game";

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeProblem(
  display: string,
  answer: number,
  operation: Problem["operation"]
): Problem {
  return { display, answer, operation };
}

export function generateProblem(correctCount: number): Problem {
  if (correctCount >= 40) return generateMaster();
  if (correctCount >= 30) return generateExpert();
  if (correctCount >= 20) return generateMultiplication();
  if (correctCount >= 10) return generateDoubleDigit();
  if (correctCount >= 5) return generateTwoDigit();
  return generateBeginner();
}

// Level 0–4: single-digit add/subtract
function generateBeginner(): Problem {
  const a = randInt(1, 9);
  const b = randInt(1, 9);
  if (Math.random() < 0.5) {
    return makeProblem(`${a} + ${b}`, a + b, "add");
  }
  const [big, small] = a >= b ? [a, b] : [b, a];
  return makeProblem(`${big} − ${small}`, big - small, "subtract");
}

// Level 5–9: two-digit + single-digit add/subtract
function generateTwoDigit(): Problem {
  const a = randInt(11, 99);
  const b = randInt(2, 9);
  if (Math.random() < 0.5) {
    return makeProblem(`${a} + ${b}`, a + b, "add");
  }
  return makeProblem(`${a} − ${b}`, a - b, "subtract");
}

// Level 10–19: two-digit + two-digit, with multiplication creeping in (30%)
function generateDoubleDigit(): Problem {
  const roll = Math.random();
  if (roll < 0.35) {
    const a = randInt(11, 99);
    const b = randInt(11, 99);
    return makeProblem(`${a} + ${b}`, a + b, "add");
  }
  if (roll < 0.7) {
    const a = randInt(11, 99);
    const b = randInt(11, 99);
    const [big, small] = a >= b ? [a, b] : [b, a];
    return makeProblem(`${big} − ${small}`, big - small, "subtract");
  }
  // 30%: single-digit multiplication intro
  const a = randInt(2, 9);
  const b = randInt(2, 9);
  return makeProblem(`${a} × ${b}`, a * b, "multiply");
}

// Level 20–29: multiplication dominant (65%), with some add/subtract
function generateMultiplication(): Problem {
  const roll = Math.random();
  if (roll < 0.65) {
    const a = randInt(2, 12);
    const b = randInt(2, 12);
    return makeProblem(`${a} × ${b}`, a * b, "multiply");
  }
  if (roll < 0.82) {
    const a = randInt(11, 99);
    const b = randInt(11, 99);
    return makeProblem(`${a} + ${b}`, a + b, "add");
  }
  const a = randInt(11, 99);
  const b = randInt(11, 99);
  const [big, small] = a >= b ? [a, b] : [b, a];
  return makeProblem(`${big} − ${small}`, big - small, "subtract");
}

// Level 30–39: division enters, mixed ops
function generateExpert(): Problem {
  const roll = Math.random();
  if (roll < 0.35) {
    // division — always whole result
    const b = randInt(2, 12);
    const answer = randInt(2, 12);
    const a = b * answer;
    return makeProblem(`${a} ÷ ${b}`, answer, "divide");
  }
  if (roll < 0.65) {
    const a = randInt(2, 15);
    const b = randInt(2, 12);
    return makeProblem(`${a} × ${b}`, a * b, "multiply");
  }
  if (roll < 0.82) {
    const a = randInt(50, 199);
    const b = randInt(11, 79);
    return makeProblem(`${a} + ${b}`, a + b, "add");
  }
  const a = randInt(50, 199);
  const b = randInt(11, 79);
  const [big, small] = a >= b ? [a, b] : [b, a];
  return makeProblem(`${big} − ${small}`, big - small, "subtract");
}

// Level 40+: chained expressions and larger multiplication
function generateMaster(): Problem {
  const roll = Math.random();
  if (roll < 0.4) {
    // chained: a × b ± c
    const a = randInt(2, 9);
    const b = randInt(2, 9);
    const c = randInt(1, 15);
    const product = a * b;
    if (product > c && Math.random() < 0.5) {
      return makeProblem(`${a} × ${b} − ${c}`, product - c, "chained");
    }
    return makeProblem(`${a} × ${b} + ${c}`, product + c, "chained");
  }
  if (roll < 0.7) {
    // larger division
    const b = randInt(2, 12);
    const answer = randInt(5, 20);
    const a = b * answer;
    return makeProblem(`${a} ÷ ${b}`, answer, "divide");
  }
  // larger multiplication
  const a = randInt(6, 15);
  const b = randInt(6, 15);
  return makeProblem(`${a} × ${b}`, a * b, "multiply");
}
