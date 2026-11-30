import Stripe from 'stripe';

// Live keys only on the production deploy; test keys on previews and locally (set per
// environment in Vercel). Without STRIPE_SECRET_KEY the download route skips the
// "still paid, not refunded" check, which is allowed only outside production.

let client: Stripe | null = null;

export function stripe() {
  if (client) return client;
  // The webhook only verifies signatures, which needs no real key.
  client = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_signature_only');
  return client;
}

export const hasStripeKey = () => Boolean(process.env.STRIPE_SECRET_KEY);
export const isProduction = () => process.env.VERCEL_ENV === 'production';
