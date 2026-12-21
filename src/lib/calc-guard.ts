// Shared calculator safety guard.
// Zero / galat input se result me NaN ya Infinity aa jaye to purana ya
// galat result screen par nahi dikhna chahiye — result clear karke
// saaf bilingual message dikhao.

export const INVALID_CALC_INPUT_MESSAGE =
  "⚠️ Galat ya zero input ki wajah se result nahi bana — saari values check karke dobara Calculate karo. (Invalid or zero input — please check all values and calculate again.)";

function hasInvalidNumber(value: unknown, seen: WeakSet<object>): boolean {
  if (typeof value === "number") return !Number.isFinite(value);
  if (typeof value === "string") return /(^|[^A-Za-z])NaN([^A-Za-z]|$)|Infinity/.test(value);
  if (value && typeof value === "object") {
    if (seen.has(value)) return false;
    seen.add(value);
    if (Array.isArray(value)) return value.some((item) => hasInvalidNumber(item, seen));
    // React elements (qualityIcon etc.) — sirf props check karo, type/owner nahi
    const obj = value as Record<string, unknown>;
    if ("$$typeof" in obj) return hasInvalidNumber(obj.props, seen);
    return Object.values(obj).some((item) => hasInvalidNumber(item, seen));
  }
  return false;
}

export function isFiniteCalcResult(value: unknown): boolean {
  return !hasInvalidNumber(value, new WeakSet());
}

/**
 * Result set karne se pehle guard: value me NaN/Infinity ho to
 * onInvalid() chala kar fallback (null / []) return karta hai,
 * warna value as-is return karta hai.
 */
export function guardCalcResult<T>(value: T, onInvalid: (() => void) | undefined, fallback: T): T;
export function guardCalcResult<T>(value: T, onInvalid?: () => void, fallback?: T | null): T | null;
export function guardCalcResult<T>(
  value: T,
  onInvalid?: () => void,
  fallback: T | null = null
): T | null {
  if (isFiniteCalcResult(value)) return value;
  onInvalid?.();
  return fallback;
}
