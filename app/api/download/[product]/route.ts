import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { Readable } from 'node:stream';
import { get } from '@vercel/blob';
import { getProduct } from '@/lib/shop/products';
import { verifyDownload } from '@/lib/shop/downloadLink';
import { hasStripeKey, isProduction, stripe } from '@/lib/shop/stripe';

// GET /api/download/<slug>?s=<session id>&t=<signature> — the link from the delivery email.
// 1) the signature must match, 2) the session must still be paid and not refunded,
// 3) the file is streamed from the private Vercel Blob (streamed bodies aren't capped at 4.5 MB).

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const page = (status: number, message: string) =>
  new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Download</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#fbf7f1;color:#1a1816;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;padding:24px;box-sizing:border-box">
<p style="max-width:28em;font-size:17px;line-height:1.55;text-align:center">${message}</p></body>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );

const SUPPORT = 'email <a href="mailto:arsenii@pomazkov.com" style="color:inherit">arsenii@pomazkov.com</a> and I’ll sort it out.';

async function stillPaid(sessionId: string) {
  const session = await stripe().checkout.sessions.retrieve(sessionId, { expand: ['payment_intent.latest_charge'] });
  if (session.payment_status !== 'paid') return false;
  const pi = session.payment_intent;
  const charge = pi && typeof pi !== 'string' ? pi.latest_charge : null;
  return !(charge && typeof charge !== 'string' && charge.refunded);
}

export async function GET(req: Request, { params }: { params: Promise<{ product: string }> }) {
  const product = getProduct((await params).product);
  if (!product) return page(404, 'This download doesn’t exist.');

  const url = new URL(req.url);
  const sessionId = url.searchParams.get('s');
  if (!verifyDownload(product.slug, sessionId, url.searchParams.get('t'))) {
    return page(403, `This download link isn’t valid. Use the link from your purchase email, or ${SUPPORT}`);
  }

  if (hasStripeKey()) {
    try {
      if (!(await stillPaid(sessionId!))) return page(403, `This order was refunded or isn’t paid. If that’s a mistake, ${SUPPORT}`);
    } catch (e) {
      console.error('[shop] Stripe check failed', e);
      return page(502, `Couldn’t check your order just now. Try again in a minute, or ${SUPPORT}`);
    }
  } else if (isProduction()) {
    return page(500, `Downloads are temporarily unavailable. Try again later, or ${SUPPORT}`);
  }

  const headers = {
    'Content-Type': 'application/zip',
    'Content-Disposition': `attachment; filename="${product.fileName}"`,
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
  };

  // Local development: serve a file from disk instead of the blob.
  const localFile = process.env[product.localFileEnv];
  if (localFile && !isProduction()) {
    const { size } = await stat(localFile);
    const stream = Readable.toWeb(createReadStream(localFile)) as ReadableStream;
    return new Response(stream, { headers: { ...headers, 'Content-Length': String(size) } });
  }

  const blob = await get(product.blobPath, { access: 'private' });
  if (!blob || blob.statusCode !== 200 || !blob.stream) {
    console.error(`[shop] blob missing: ${product.blobPath}`);
    return page(500, `The file is temporarily unavailable. Try again later, or ${SUPPORT}`);
  }
  return new Response(blob.stream, {
    headers: { ...headers, ...(blob.blob.size ? { 'Content-Length': String(blob.blob.size) } : {}) },
  });
}
