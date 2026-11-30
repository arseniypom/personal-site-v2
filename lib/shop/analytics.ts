import type Stripe from 'stripe';

// Server-side PostHog event for a completed purchase. distinct_id is the visitor's PostHog id,
// passed to Stripe as client_reference_id by CourseTracking, so the purchase lands in the same
// funnel as their page views and clicks. Best effort: never blocks delivery.
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? 'phc_oBNm67uQXiweRusKfka7XrKN6r73P2JPDxaqsH7b6aR8';

export async function trackPurchase(session: Stripe.Checkout.Session, product: string) {
  try {
    await fetch('https://eu.i.posthog.com/i/v0/e/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: KEY,
        event: 'purchase_completed',
        distinct_id: session.client_reference_id || session.id,
        properties: {
          course: product,
          product,
          revenue: (session.amount_total ?? 0) / 100,
          currency: session.currency,
          country: session.customer_details?.address?.country,
          livemode: session.livemode,
          env: process.env.VERCEL_ENV ?? 'development',
          $insert_id: `purchase-${session.id}`,
          $process_person_profile: false,
        },
      }),
    });
  } catch (e) {
    console.error('[shop] PostHog purchase event failed', e);
  }
}
