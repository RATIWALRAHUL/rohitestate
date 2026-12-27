// shortcut: in-memory, per-instance only — resets on deploy/restart and doesn't
// share state across multiple server instances. Fine at this traffic scale;
// upgrade to a shared store (e.g. Redis) if the site ever runs multi-instance.
const hits = new Map<string, { count: number; windowStart: number }>();

export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now - entry.windowStart > windowMs) {
    hits.set(key, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}
