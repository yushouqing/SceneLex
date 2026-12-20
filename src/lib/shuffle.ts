/**
 * Pure Fisher-Yates shuffle returning a new array without mutating the input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Fisher-Yates shuffle that avoids returning the exact same reference sequence
 * whenever `items.length > 1`. Uses bounded retries and a left-rotation fallback
 * so deterministic RNG states (e.g. unit tests) never loop infinitely.
 */
export function shuffleAvoidingSameOrder<T>(items: readonly T[]): T[] {
  if (items.length <= 1) {
    return [...items];
  }

  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = shuffleArray(items);
    const sameOrder = candidate.every((item, idx) => item === items[idx]);
    if (!sameOrder) {
      return candidate;
    }
  }

  return [...items.slice(1), items[0]];
}
