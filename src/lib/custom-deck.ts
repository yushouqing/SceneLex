/**
 * Zero-backend Teacher / Parent Custom 3D Clay Deck URL codec (`SLD1.<base64url>`).
 * Packs a custom deck title, chosen Pixar 3D clay backdrop path, and up to 16 custom cards
 * directly into a compact shareable URL & scannable QR code — 0 server storage needed!
 */

export interface CustomCard {
  word: string;
  zh: string;
  example?: string;
}

export interface CustomClayDeck {
  v: 1;
  title: string;
  backdrop: string;
  cards: CustomCard[];
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64: string): string {
  const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function encodeCustomDeck(deck: CustomClayDeck): string {
  const compact = {
    v: 1,
    t: deck.title.trim().slice(0, 48),
    b: deck.backdrop,
    c: deck.cards
      .filter((c) => c.word.trim() && c.zh.trim())
      .slice(0, 16)
      .map((c) => [c.word.trim().slice(0, 40), c.zh.trim().slice(0, 32), (c.example ?? '').trim().slice(0, 90)]),
  };
  return `SLD1.${toBase64Url(JSON.stringify(compact))}`;
}

export function decodeCustomDeck(raw: string): CustomClayDeck | null {
  try {
    const trimmed = raw.trim();
    const token = trimmed.includes('deck=')
      ? decodeURIComponent(trimmed.split('deck=')[1]?.split('&')[0] ?? '')
      : trimmed;
    if (!token.startsWith('SLD1.')) return null;
    const parsed = JSON.parse(fromBase64Url(token.slice(5))) as {
      v?: number;
      t?: string;
      b?: string;
      c?: Array<[string, string, string?]>;
    };
    if (parsed.v !== 1 || !parsed.t || !parsed.b || !Array.isArray(parsed.c) || parsed.c.length === 0) {
      return null;
    }
    // Security: restrict backdrop strictly to local /scenes/ paths
    const safeBackdrop = parsed.b.startsWith('/scenes/') ? parsed.b : '/scenes/kitchen-vocabulary.webp';
    return {
      v: 1,
      title: String(parsed.t).slice(0, 48),
      backdrop: safeBackdrop,
      cards: parsed.c
        .filter((row) => Array.isArray(row) && row[0] && row[1])
        .slice(0, 16)
        .map((row) => ({
          word: String(row[0]).slice(0, 40),
          zh: String(row[1]).slice(0, 32),
          example: row[2] ? String(row[2]).slice(0, 90) : undefined,
        })),
    };
  } catch {
    return null;
  }
}
