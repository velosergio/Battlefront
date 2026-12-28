import { db } from '../../../server/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const headers = { 'Cache-Control': 'no-store' };
  try {
    // La tabla debe existir incluso si todavía no hay usuarios registrados.
    await db().user.findFirst({ select: { id: true } });
    return Response.json({ ok: true }, { headers });
  } catch {
    return Response.json({ ok: false }, { status: 503, headers });
  }
}
