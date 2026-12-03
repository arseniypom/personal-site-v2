// Landing copy for /links/video-editing: the AI Editing System ($29 guide + kit).
// Rendered by [course]/ProductLanding.tsx. ==word== gets the yellow marker.
// Source of truth for the product: Blog [EN]/Products/AI Editing System (guide.html, kit/).

export type ProductPage = {
  eyebrow: string;
  headline: string;
  sub: string;
  /** Optional quiet line under the hero buttons. */
  meta?: string;
  /** Label of every button that scrolls to the price. */
  cta: string;
  /** Heading and one line above the Finder window. */
  files: { title: string; sub: string };
  proof: {
    title: string;
    stats: { value: string; label: string }[];
    timeline: { src: string; caption: string };
    frames: string[];
    reelUrl: string;
  };
  forYou: { title: string; items: { lead: string; rest: string }[]; notFor: string };
  steps: { title: string; items: { title: string; text: string }[] };
  inside: {
    title: string;
    pages: { src: string; alt: string }[];
    /** Last preview: blurred page with "+N pages" on top. */
    more: { src: string; count: number };
    guide: { title: string; items: string[] };
    kit: { title: string; items: string[] };
  };
  editors: {
    title: string;
    items: { name: string; icon: string; price: string; runsOn: string; bestFor: string }[];
    levels: { name: string; text: string }[];
  };
  author: { hello: string; photo: string; text: string; stats: { value: string; label: string; flag?: boolean }[] };
  offer: {
    title: string;
    name: string;
    price: string;
    priceNote: string;
    features: string[];
    terms: string;
    /** Checkout link. Empty until the payment link exists: the button then has no href. */
    checkoutUrl: string;
  };
  faq: { q: string; a: string }[];
  close: { title: string; text: string };
};

const IMG = '/video-editing';

// Proof in the hero: views on @ask.arsenii since the account started. Keep it exactly true.
export const VIEWS = '740K'; // 743.5K on Dec 1: 12 reels + 3 trial reels, rounded down
export const VIEWS_PERIOD = '3 weeks';

// Stripe Payment Link, account "Pomazkov". The live link (Managed Payments on) is used only on the
// production deploy; elsewhere the test-mode link, which redirects to localhost:3199.
// Both carry metadata product=video-editing, which the webhook uses to send the download email.
const STRIPE_LIVE = process.env.VERCEL_ENV === 'production';
const CHECKOUT_LIVE = 'https://buy.stripe.com/6oU6oH4NM0abdPxgZ0afS04';
const CHECKOUT_TEST = 'https://buy.stripe.com/test_6oU6oH4NM0abdPxgZ0afS04';

export const videoEditing: ProductPage = {
  eyebrow: 'For Reels, TikTok and Shorts',
  headline: `The editing system behind ==${VIEWS} views== in ${VIEWS_PERIOD}`,
  sub: '[[claude]]Claude edits every reel I post. It takes about 15 minutes of my time, so I can post every day. Now it can edit yours.',
  cta: 'Get it for $29',
  files: {
    title: 'Exactly what you get',
    sub: 'The 19-page guide and 140+ files, ready to hand to Claude. Open any folder to look inside.',
  },

  proof: {
    title: 'From raw to ready‑to‑post, all done by [[claude]]Claude', // non-breaking hyphens
    stats: [
      { value: '5:20', label: 'raw footage' },
      { value: '1:03', label: 'finished reel' },
      { value: '3+ h', label: 'my time per reel before AI' },
      { value: '15 min', label: 'my attention per reel now' },
    ],
    timeline: {
      src: `${IMG}/fcp-timeline-13.jpg`,
      caption: 'The timeline Claude built for this reel: cut-outs, captions, graphics, video, voice, sounds.',
    },
    frames: [1, 2, 3, 4, 5, 6].map((n) => `${IMG}/reel13-${n}.jpg`),
    reelUrl: 'https://www.instagram.com/reels/DgP4FHkAlPN/',
  },

  forYou: {
    title: 'Made for you if',
    items: [
      { lead: 'You want your account to grow,', rest: 'and you know that means posting a lot.' },
      { lead: 'Editing eats your week,', rest: 'and an editor costs more than you make from content.' },
      { lead: 'You want to look like a real brand,', rest: 'not cheap AI slop.' },
    ],
    notFor:
      'Not for you if you want one button that posts a finished video without checking. I tested that kind of autopilot, and the guide explains why I don’t use it.',
  },

  steps: {
    title: 'How it works',
    items: [
      {
        title: 'Set up once',
        text: 'Open Claude, attach the PDF and send one prompt. Claude installs the tools and the editing skill, then connects your editor. About 15 minutes.',
      },
      {
        title: 'Claude edits in stages',
        text: 'Cuts, voice, graphics, captions and sounds. It stops after each stage, so you check before it moves on.',
      },
      {
        title: 'Give notes and post',
        text: '“That joke didn’t land, cut it.” Claude fixes it, and the notes you repeat become rules for the next reel.',
      },
    ],
  },

  inside: {
    title: 'What’s inside',
    pages: [
      { src: `${IMG}/page-01.jpg`, alt: 'Guide cover: Edit reels with AI' },
      { src: `${IMG}/page-03.jpg`, alt: 'Page 3: let Claude set it up' },
      { src: `${IMG}/page-09.jpg`, alt: 'Page 9: pick your editor' },
    ],
    more: { src: `${IMG}/page-13.jpg`, count: 16 },
    guide: {
      title: 'The guide · 19 pages',
      items: [
        'Setup with one prompt',
        'Which editor and which level to pick',
        'How to record so the edit is easy',
        'How to clone a style you like, or build your own',
        'The 7-stage process, step by step',
        'Connecting Edits and DaVinci Resolve',
        'How to give notes, a pre-post checklist and every link',
      ],
    },
    kit: {
      title: 'The kit folder',
      items: [
        'My editing skill: 7 stages, stops and 35 scripts',
        'A tested playbook for Edits for Mac, so Claude edits your project live in the app',
        '4 ready styles (dark, split panel, minimal, dialogue) and a blank template',
        'Every prompt from the guide in one file',
        'My Remotion graphics code and a free font, for Level 2',
      ],
    },
  },

  editors: {
    title: 'Works in your editor',
    items: [
      {
        name: 'Edits',
        icon: `${IMG}/icon-edits.jpg`,
        price: 'Free',
        runsOn: 'Mac with Apple silicon',
        bestFor: 'The simplest start',
      },
      {
        name: 'DaVinci Resolve',
        icon: `${IMG}/icon-davinci.png`,
        price: 'Free',
        runsOn: 'Mac, Windows, Linux',
        bestFor: 'More control, on any computer',
      },
      {
        name: 'Final Cut Pro',
        icon: `${IMG}/icon-fcp.png`,
        price: 'Paid',
        runsOn: 'Mac',
        bestFor: 'Full control. It’s what I use',
      },
    ],
    levels: [
      { name: 'Level 1 · Clean cut', text: 'Synced mic, the best takes, no pauses, a clean voice and captions.' },
      { name: 'Level 2 · Full edit', text: 'Everything in Level 1, plus graphics on the right words and sound effects.' },
    ],
  },

  author: {
    hello: 'Hi, I’m Arsenii',
    photo: '/arsenii-course.jpg',
    text: 'I post reels about AI on @ask.arsenii and edit every one of them with this system. A reel used to take me over 3 hours in the editor. Now it’s ==about 15 minutes== of checking and notes.',
    stats: [
      { value: '8 years', label: 'building software, in Big Tech and AI startups' },
      { value: 'UK Global Talent', label: 'Recognised by the UK for exceptional work in tech', flag: true },
    ],
  },

  offer: {
    title: 'Get the system',
    name: 'AI Editing System',
    price: '$29',
    priceNote: 'one-time',
    features: [
      '19-page guide (PDF)',
      'My editing skill with 35 scripts',
      'A tested playbook for Edits for Mac',
      '4 ready styles and a blank template',
      'Every prompt in one file',
      'Remotion graphics code and a free font',
    ],
    terms: 'Taxes calculated at checkout · You also need a paid Claude plan (Pro, about $20 a month)',
    checkoutUrl: STRIPE_LIVE ? CHECKOUT_LIVE : CHECKOUT_TEST,
  },

  faq: [
    {
      q: 'I’ve never edited a video. Will I manage?',
      a: 'Yes. Claude does the setup and the editing. Your part is watching the result and saying what to change.',
    },
    {
      q: 'What do I need?',
      a: 'A paid Claude plan (Pro or higher, Claude Code is included), a Mac or Windows computer, a phone that films in 1080p and about 15 minutes for the first setup.',
    },
    {
      q: 'Is there a subscription?',
      a: 'No. You pay once. The only ongoing cost is your own Claude plan.',
    },
    {
      q: 'Does it render the video for me?',
      a: 'It builds the edit inside your editor, so you can still move any cut by hand. You export the MP4 from the editor when you’re happy with it.',
    },
    {
      q: 'Why not a one-click tool?',
      a: 'I tested the most complete autopilot I could find on a real reel: 30 minutes of waiting for the first preview, then 8 problems to fix, and about twice the tokens. Editing in stages takes about 15 minutes of my active time, half of that wait, and I steer as it goes.',
    },
    {
      q: 'What if I get stuck?',
      a: 'Ask Claude first: it has the guide and the kit. If you’re still stuck, email me at arsenii@pomazkov.com.',
    },
  ],

  close: {
    title: 'Edit your next reel with Claude',
    text: '$29 · one-time · PDF + kit folder',
  },
};
