/**
 * Brute-force protection for staff sign-in (single web container, in memory).
 *
 * - Per phone number: after LOGIN_MAX_FAILURES_PER_ACCOUNT failed attempts the
 *   account is locked for LOGIN_LOCK_MINUTES (counted from the latest failure).
 * - Per client IP: at most LOGIN_MAX_ATTEMPTS_PER_IP attempts per window, which
 *   stops one address from spraying many phone numbers.
 *
 * A locked account is refused before the password is checked, so a correct
 * guess during the lock window does not reveal itself. Success clears the
 * account counter. Keys are hashed; phone numbers are never logged.
 */
import { createHash } from 'crypto'

const WINDOW_MS = Number(process.env.LOGIN_LOCK_MINUTES ?? 15) * 60_000
const MAX_ACCOUNT_FAILURES = Number(process.env.LOGIN_MAX_FAILURES_PER_ACCOUNT ?? 5)
const MAX_IP_ATTEMPTS = Number(process.env.LOGIN_MAX_ATTEMPTS_PER_IP ?? 30)

type Bucket = { count: number; reset: number }
const accountFailures = new Map<string, Bucket>()
const ipAttempts = new Map<string, Bucket>()

const key = (v: string) => createHash('sha256').update(v).digest('hex').slice(0, 32)

function live(map: Map<string, Bucket>, k: string, now: number): Bucket | undefined {
  const b = map.get(k)
  if (b && b.reset <= now) {
    map.delete(k)
    return undefined
  }
  return b
}

function prune(map: Map<string, Bucket>, now: number) {
  if (map.size > 10_000) for (const [k, v] of map) if (v.reset <= now) map.delete(k)
}

/** Client IP from the reverse proxy (Caddy sets X-Forwarded-For / X-Real-IP). */
export function clientIp(headers: unknown): string {
  const get = (name: string): string | undefined => {
    if (!headers) return undefined
    if (typeof (headers as Headers).get === 'function') return (headers as Headers).get(name) ?? undefined
    const v = (headers as Record<string, string | string[] | undefined>)[name]
    return Array.isArray(v) ? v[0] : v
  }
  const fwd = get('x-forwarded-for')
  return (fwd?.split(',')[0] || get('x-real-ip') || 'unknown').trim()
}

/** Returns the reason the attempt must be refused, or null if it may proceed. Counts the attempt. */
export function checkLoginAllowed(phone: string, ip: string, now = Date.now()): 'account_locked' | 'ip_limited' | null {
  const ipKey = key(ip)
  const ipBucket = live(ipAttempts, ipKey, now)
  if (ipBucket) {
    ipBucket.count += 1
    if (ipBucket.count > MAX_IP_ATTEMPTS) return 'ip_limited'
  } else {
    ipAttempts.set(ipKey, { count: 1, reset: now + WINDOW_MS })
    prune(ipAttempts, now)
  }
  const acct = live(accountFailures, key(phone), now)
  if (acct && acct.count >= MAX_ACCOUNT_FAILURES) return 'account_locked'
  return null
}

export function recordLoginFailure(phone: string, now = Date.now()): void {
  const k = key(phone)
  const b = live(accountFailures, k, now)
  if (b) {
    b.count += 1
    b.reset = now + WINDOW_MS // lock runs from the latest failure
  } else {
    accountFailures.set(k, { count: 1, reset: now + WINDOW_MS })
    prune(accountFailures, now)
  }
}

export function recordLoginSuccess(phone: string): void {
  accountFailures.delete(key(phone))
}

/** Test hook. */
export function resetLoginThrottle(): void {
  accountFailures.clear()
  ipAttempts.clear()
}
