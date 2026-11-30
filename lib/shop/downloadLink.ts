import { createHmac, timingSafeEqual } from 'node:crypto';

// Download links are `/api/download/<slug>?s=<checkout session id>&t=<signature>`.
// The signature binds the product to one paid Checkout Session, so a link can't be
// edited into a link for another product. No database: the session id is the order id.

function secret() {
  const s = process.env.DOWNLOAD_LINK_SECRET;
  if (!s || s.length < 32) throw new Error('DOWNLOAD_LINK_SECRET is missing or shorter than 32 characters');
  return s;
}

const sign = (slug: string, sessionId: string) =>
  createHmac('sha256', secret()).update(`${slug}:${sessionId}`).digest('base64url');

export function downloadUrl(origin: string, slug: string, sessionId: string) {
  const url = new URL(`/api/download/${slug}`, origin);
  url.searchParams.set('s', sessionId);
  url.searchParams.set('t', sign(slug, sessionId));
  return url.toString();
}

export function verifyDownload(slug: string, sessionId: string | null, token: string | null) {
  if (!sessionId || !token || !sessionId.startsWith('cs_')) return false;
  const expected = Buffer.from(sign(slug, sessionId));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
