import type { DigitalProduct } from './products';

// Delivery email via Resend (REST, no SDK). Sender must be on a domain verified in Resend,
// set by EMAIL_FROM, e.g. "Arsenii <arsenii@mail.pomazkov.com>". Replies go to EMAIL_REPLY_TO.
// Without RESEND_API_KEY (local dev) the email is printed to the server log instead.

const REPLY_TO = process.env.EMAIL_REPLY_TO || 'arsenii@pomazkov.com';
// Absolute URL: email clients load images from the live site.
const AVATAR = 'https://www.pomazkov.com/avatar.jpg';

export function deliveryEmail(product: DigitalProduct, link: string) {
  const subject = `Your ${product.name}`;
  const text = [
    'Hi!',
    '',
    `Thanks for buying the ${product.name} 🎉 Download the guide and the kit here:`,
    link,
    '',
    'The link is yours to keep, so you can download it again any time.',
    '',
    'How to start:',
    '1. Unzip the file.',
    '2. In the Claude desktop app, switch to Code and choose the ai-editing-kit folder as the project folder.',
    '3. Attach the PDF and send the setup prompt from page 3.',
    '',
    'Got a question? Just hit reply, I’m always happy to help.',
    '',
    'Enjoy, and happy editing!',
    'Arsenii',
  ].join('\n');

  const html = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#fbf7f1;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf7f1;">
<tr><td align="center" style="padding:40px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:24px;border:1px solid #ebe6df;">
<tr><td style="padding:36px 32px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#1a1816;font-size:16px;line-height:1.55;">
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 18px;"><tr>
<td style="padding-right:12px;vertical-align:middle;"><img src="${AVATAR}" width="44" height="44" alt="Arsenii" style="display:block;width:44px;height:44px;border-radius:50%;"></td>
<td style="vertical-align:middle;font-size:18px;font-weight:600;">Hi!</td>
</tr></table>
<p style="margin:0 0 24px;">Thanks for buying the ${product.name} 🎉 Your guide and kit are ready.</p>
<p style="margin:0 0 24px;"><a href="${link}" style="display:inline-block;padding:14px 26px;border-radius:999px;background:#1a1816;color:#ffffff;font-weight:600;text-decoration:none;">Download the guide and kit</a></p>
<p style="margin:0 0 24px;color:#5f5751;font-size:15px;">The link is yours to keep, so you can download it again any time.</p>
<p style="margin:0 0 8px;font-weight:600;">How to start</p>
<ol style="margin:0 0 24px;padding-left:20px;color:#5f5751;font-size:15px;">
<li>Unzip the file.</li>
<li>In the Claude desktop app, switch to Code and choose the <b>ai-editing-kit</b> folder as the project folder.</li>
<li>Attach the PDF and send the setup prompt from page 3.</li>
</ol>
<p style="margin:0 0 16px;">Got a question? Just hit reply, I’m always happy to help.</p>
<p style="margin:0;">Enjoy, and happy editing!<br>Arsenii</p>
</td></tr></table>
<p style="margin:16px 0 0;max-width:520px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;font-size:12px;line-height:1.5;color:#8f8780;word-break:break-all;">If the button doesn’t work, copy this link: ${link}</p>
</td></tr></table>
</body></html>`;

  return { subject, text, html };
}

/** Sends once per Checkout Session: the idempotency key dedupes Stripe's webhook retries for 24 h. */
export async function sendDeliveryEmail(to: string, product: DigitalProduct, link: string, sessionId: string) {
  const { subject, text, html } = deliveryEmail(product, link);
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    if (process.env.VERCEL_ENV === 'production') throw new Error('RESEND_API_KEY is missing');
    console.log(`[shop] email not sent (no RESEND_API_KEY). To: ${to}\nSubject: ${subject}\n\n${text}`);
    return;
  }

  const from = process.env.EMAIL_FROM;
  if (!from) throw new Error('EMAIL_FROM is missing');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `delivery-${sessionId}`,
    },
    body: JSON.stringify({ from, to, reply_to: REPLY_TO, subject, text, html }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
