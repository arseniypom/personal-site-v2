// Digital products sold through Stripe Payment Links and delivered by email.
// Flow: Stripe webhook (checkout.session.completed) -> email with a signed link ->
// /api/download/<slug> checks the link and the payment, then streams the file.
// The file itself lives in a PRIVATE Vercel Blob (this repo is public, so never commit it).

export type DigitalProduct = {
  slug: string;
  name: string;
  /** Pathname inside the private Vercel Blob store. */
  blobPath: string;
  /** Local file used instead of the blob in development (env override, see `localFileEnv`). */
  localFileEnv: string;
  /** File name the buyer's browser saves. */
  fileName: string;
};

export const products: DigitalProduct[] = [
  {
    slug: 'video-editing',
    name: 'AI Editing System',
    blobPath: 'products/video-editing/AI-Editing-System.zip',
    localFileEnv: 'VIDEO_EDITING_LOCAL_FILE',
    fileName: 'AI-Editing-System.zip',
  },
];

export const getProduct = (slug: string | null | undefined) => products.find((p) => p.slug === slug);
