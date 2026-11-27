const unitMs: Record<string, number> = {
  ns: 1e-6,
  us: 1e-3,
  µs: 1e-3,
  ms: 1,
  s: 1000,
  m: 60_000,
  h: 3_600_000,
};

const whole = /^(\d+(?:\.\d+)?(?:ns|us|µs|ms|s|m|h))+$/;
const part = /(\d+(?:\.\d+)?)(ns|us|µs|ms|s|m|h)/g;

/**
 * Parses a Go duration string ("90s", "15m", "1h30m", "0") into milliseconds.
 * Returns null when the text is not a valid Go duration.
 */
export function parseGoDuration(text: string): number | null {
  const s = text.trim();
  if (s === "0") {
    return 0;
  }
  if (!whole.test(s)) {
    return null;
  }
  let ms = 0;
  for (const m of s.matchAll(part)) {
    ms += parseFloat(m[1]) * unitMs[m[2]];
  }
  return ms;
}

/** Short human form of a duration in ms, e.g. "1 h 30 min". */
export function describeDuration(ms: number): string {
  if (ms === 0) {
    return "0";
  }
  const parts: string[] = [];
  const d = Math.floor(ms / 86_400_000);
  const h = Math.floor((ms % 86_400_000) / 3_600_000);
  const m = Math.floor((ms % 3_600_000) / 60_000);
  const s = Math.round((ms % 60_000) / 1000);
  if (d) parts.push(`${d} d`);
  if (h) parts.push(`${h} h`);
  if (m) parts.push(`${m} min`);
  if (s && !d) parts.push(`${s} s`);
  return parts.join(" ") || `${ms} ms`;
}
