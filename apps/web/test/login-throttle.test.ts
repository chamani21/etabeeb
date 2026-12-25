import { describe, it, expect, beforeEach } from 'vitest'
import { checkLoginAllowed, clientIp, recordLoginFailure, recordLoginSuccess, resetLoginThrottle } from '@/lib/etabib/login-throttle'
import { isSameOrigin } from '@/middleware'

describe('login brute-force throttle', () => {
  beforeEach(() => resetLoginThrottle())

  it('locks an account after 5 failures and unlocks after the window', () => {
    const t = 1_000_000
    for (let i = 0; i < 5; i++) {
      expect(checkLoginAllowed('+923000000001', '1.1.1.1', t)).toBeNull()
      recordLoginFailure('+923000000001', t)
    }
    expect(checkLoginAllowed('+923000000001', '2.2.2.2', t)).toBe('account_locked')
    // another account is unaffected
    expect(checkLoginAllowed('+923000000002', '1.1.1.1', t)).toBeNull()
    // 15 minutes after the latest failure the lock lifts
    expect(checkLoginAllowed('+923000000001', '3.3.3.3', t + 15 * 60_000 + 1)).toBeNull()
  })

  it('success clears the failure count', () => {
    for (let i = 0; i < 4; i++) recordLoginFailure('+923000000003')
    recordLoginSuccess('+923000000003')
    recordLoginFailure('+923000000003')
    expect(checkLoginAllowed('+923000000003', '1.1.1.1')).toBeNull()
  })

  it('limits attempts per IP across many accounts', () => {
    const t = 5_000_000
    for (let i = 0; i < 30; i++) expect(checkLoginAllowed(`+92300000${1000 + i}`, '9.9.9.9', t)).toBeNull()
    expect(checkLoginAllowed('+923009999999', '9.9.9.9', t)).toBe('ip_limited')
    expect(checkLoginAllowed('+923009999999', '8.8.8.8', t)).toBeNull()
  })

  it('reads the client IP from proxy headers (plain object or Headers)', () => {
    expect(clientIp({ 'x-forwarded-for': '5.5.5.5, 10.0.0.1' })).toBe('5.5.5.5')
    expect(clientIp(new Headers({ 'x-real-ip': '6.6.6.6' }))).toBe('6.6.6.6')
    expect(clientIp(undefined)).toBe('unknown')
  })
})

describe('same-origin API check', () => {
  it('requires an exact host match', () => {
    expect(isSameOrigin(null, 'app.etabeeb.online')).toBe(true)
    expect(isSameOrigin('https://app.etabeeb.online', 'app.etabeeb.online')).toBe(true)
    expect(isSameOrigin('https://app.etabeeb.online.evil.example', 'app.etabeeb.online')).toBe(false)
    expect(isSameOrigin('https://evil.example', 'app.etabeeb.online')).toBe(false)
    expect(isSameOrigin('not a url', 'app.etabeeb.online')).toBe(false)
  })
})
