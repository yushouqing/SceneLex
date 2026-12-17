/**
 * SceneLex 6.0 Connected Speech X-Ray Engine (Pure Client Phonology).
 * Automatically annotates natural English sentences with:
 * - C+V Linking arcs (`‿`): consonant-final word linking into vowel-initial word (`rinse‿it`, `pick‿up`)
 * - Weak Forms (`/tə/`, `/fər/`, `/əv/`, `/ən/`): unstressed function words natives reduce in speech
 * - Unreleased Plosive / Elision (`nex(t) stop`, `goo(d) job`): adjacent stop consonants where the first drops
 */

export interface SpeechToken {
  raw: string;
  clean: string;
  /** True when this word links smoothly into the next word via consonant->vowel catenation */
  linksToNext: boolean;
  /** IPA hint if this word is commonly reduced (weak form) in natural speech */
  weakFormIpa?: string;
  /** Trailing letter that becomes unreleased/elided before the next stop consonant */
  elidedFinalChar?: string;
}

const WEAK_FORMS: Record<string, string> = {
  a: '/ə/',
  an: '/ən/',
  the: '/ðə/',
  to: '/tə/',
  for: '/fər/',
  of: '/əv/',
  and: '/ən/',
  or: '/ər/',
  at: '/ət/',
  from: '/frəm/',
  can: '/kən/',
  are: '/ər/',
  your: '/jər/',
  you: '/jə/',
  him: '/ɪm/',
  her: '/ər/',
  them: '/ðəm/',
  that: '/ðət/',
  have: '/əv/',
  some: '/səm/',
};

const CONSONANT_END = /[bcdfghjklmnpqrstvwxz]$/;
const VOWEL_START = /^[aeiou]/;
const PLOSIVE_END = /[tdpkbg]$/;
const STOP_START = /^[tdpkbgmnfvs]/;

export function analyzeConnectedSpeech(sentence: string): SpeechToken[] {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);
  const tokens: SpeechToken[] = rawTokens.map((raw) => ({
    raw,
    clean: raw.toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, ''),
    linksToNext: false,
  }));

  for (let i = 0; i < tokens.length; i++) {
    const curr = tokens[i];
    const next = tokens[i + 1];
    const hasHardPunctAfter = /[.,!?;:—–]$/.test(curr.raw);

    // 1. Weak forms (never reduce if sentence-final)
    if (i < tokens.length - 1 && !hasHardPunctAfter && WEAK_FORMS[curr.clean]) {
      curr.weakFormIpa = WEAK_FORMS[curr.clean];
    }

    if (!next || hasHardPunctAfter || !curr.clean || !next.clean) continue;

    // 2. Consonant -> Vowel Linking (e.g. "pick up", "rinse it", "an apple", "check in")
    // Exclude silent-e exceptions only if preceded by vowel; actually words ending in -e like "rinse" end in /s/ sound!
    const endsWithConsonantSound =
      CONSONANT_END.test(curr.clean) ||
      (/[bcdfghjklmnpqrstvwxz]e$/.test(curr.clean) && !/(ee|oe|ye|ae)$/.test(curr.clean));
    const startsWithVowelSound =
      VOWEL_START.test(next.clean) && !/^uni|^use|^one|^once/.test(next.clean);

    if (endsWithConsonantSound && startsWithVowelSound) {
      curr.linksToNext = true;
    }

    // 3. Unreleased plosive / elision (e.g. "next stop", "good morning", "want to", "asked me")
    if (
      curr.clean.length >= 3 &&
      PLOSIVE_END.test(curr.clean) &&
      STOP_START.test(next.clean) &&
      /[a-z]$/.test(curr.raw)
    ) {
      curr.elidedFinalChar = curr.raw.slice(-1);
    }
  }

  return tokens;
}

export function countConnectedFeatures(tokens: SpeechToken[]): {
  links: number;
  weakForms: number;
  elisions: number;
} {
  let links = 0;
  let weakForms = 0;
  let elisions = 0;
  for (const t of tokens) {
    if (t.linksToNext) links++;
    if (t.weakFormIpa) weakForms++;
    if (t.elidedFinalChar) elisions++;
  }
  return { links, weakForms, elisions };
}
