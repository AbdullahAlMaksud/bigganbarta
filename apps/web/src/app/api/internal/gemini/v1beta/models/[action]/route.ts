import { createHash, timingSafeEqual } from 'node:crypto';

export const maxDuration = 120;

const noStore = { 'Cache-Control': 'no-store' };
const digest = (value: string) => createHash('sha256').update(value).digest();

export async function POST(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const secret = process.env.API_SECRET;
  const supplied = request.headers.get('x-api-secret');
  if (!secret || !supplied || !timingSafeEqual(digest(secret), digest(supplied))) {
    return Response.json({ error: { message: 'Unauthorized' } }, { status: 401, headers: noStore });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: { message: 'Gemini relay is not configured' } }, { status: 503, headers: noStore });
  }

  const { action } = await params;
  if (!/^gemini-[a-z0-9][a-z0-9.-]*:generateContent$/.test(action)) {
    return Response.json({ error: { message: 'Unknown Gemini operation' } }, { status: 404, headers: noStore });
  }

  try {
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: await request.text(),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(88000)]),
    });
    return new Response(upstream.body, {
      status: upstream.status,
      headers: { ...noStore, 'Content-Type': upstream.headers.get('content-type') ?? 'application/json' },
    });
  } catch {
    return Response.json({ error: { message: 'Unable to reach Gemini' } }, { status: 502, headers: noStore });
  }
}
