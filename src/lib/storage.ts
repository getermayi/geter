/** localStorage helpers wrapped in try/catch (private mode, disabled storage, SSR). */
export function getWithExpiry(key: string): string | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const { value, expires } = JSON.parse(raw) as { value: string; expires: number };
    if (Date.now() > expires) {
      window.localStorage.removeItem(key);
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

export function setWithExpiry(key: string, value: string, days: number) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + days * 864e5 }));
  } catch {
    /* storage unavailable: ignore */
  }
}
