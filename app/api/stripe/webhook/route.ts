import type Stripe from 'stripe';
import { stripe } from '@/lib/shop/stripe';
import { getProduct } from '@/lib/shop/products';
import { downloadUrl } from '@/lib/shop/downloadLink';
import { sendDeliveryEmail } from '@/lib/shop/email';
import { trackPurchase } from '@/lib/shop/analytics';

// Stripe webhook: events checkout.session.completed and checkout.session.async_payment_succeeded.
// Which product was bought comes from the Payment Link's metadata (product=<slug>), which Stripe
// copies onto the Checkout Session. Sessions without it (the courses) are ignored.
// A non-2xx answer makes Stripe retry; the email idempotency key prevents a second email.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return new Response('Webhook secret not configured', { status: 500 });

  const body = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(body, req.headers.get('stripe-signature') ?? '', secret);
  } catch {
    return new Response('Bad signature', { status: 400 });
  }

  if (event.type !== 'checkout.session.completed' && event.type !== 'checkout.session.async_payment_succeeded') {
    return Response.json({ ignored: event.type });
  }

  const session = event.data.object;
  const product = getProduct(session.metadata?.product);
  if (!product) return Response.json({ ignored: 'not a digital product' });
  // Delayed methods (Bacs, SEPA) complete as "unpaid" first; the async_payment_succeeded event delivers.
  if (session.payment_status !== 'paid') return Response.json({ waiting: session.payment_status });

  const email = session.customer_details?.email;
  if (!email) {
    console.error(`[shop] session ${session.id} has no customer email`);
    return new Response('No customer email', { status: 500 });
  }

  const origin = process.env.SITE_URL || new URL(req.url).origin;
  await sendDeliveryEmail(email, product, downloadUrl(origin, product.slug, session.id), session.id);
  await trackPurchase(session, product.slug);
  return Response.json({ delivered: product.slug });
}
