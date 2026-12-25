export const dynamic = 'force-dynamic'

// Liveness only: the public site holds no data and no secrets.
export function GET() {
  return Response.json({ status: 'ok', service: 'etabeeb-public-site' }, { headers: { 'Cache-Control': 'no-store' } })
}
