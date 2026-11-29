// Long landing copy for /links/claude-7-days. Rendered by CourseLanding.tsx.
// ==word== gets the yellow marker (rendered by Marked in CourseLanding.tsx).

export type Tier = {
  id: string;
  /** Stripe Payment Link for the full price of this plan. */
  checkoutUrl: string;
  name: string;
  price: string;
  tag?: string;
  features: string[];
  /** Shown as a highlighted box under the features. */
  bonus?: { label: string; title: string; text: string };
  featured?: boolean;
};

export type Landing = {
  /** Small line above the headline. */
  eyebrow: string;
  headline: string;
  sub: string;
  /** One quiet line under the hero buttons. */
  meta: string;
  /** Label of every button that scrolls to the plans. */
  cta: string;
  painsTitle: string;
  pains: { lead: string; rest: string }[];
  levelsTitle: string;
  levelsSub: string;
  /** `text` is what you have after that day. */
  levels: { title: string; text: string }[];
  /** Extra row at the end of the levels list. */
  personal: { title: string; text: string };
  author: {
    hello: string;
    photo: string;
    text: string;
    stats: { value: string; label: string; flag?: boolean }[];
  };
  pricingTitle: string;
  /** A tier shown as already gone (scarcity anchor), without a button. */
  soldOut?: string;
  tiers: Tier[];
  /** One line under the plans: payment, access date, extra cost. */
  terms: string;
  faq: { q: string; a: string }[];
  close: { title: string; text: string };
};

export const START_DATE = 'December 7';

// Full-price Stripe Payment Links, account "Pomazkov": live on production, test_ twin elsewhere
// (test links redirect to localhost:3199, live ones to www.pomazkov.com). Products/links carry
// metadata course=claude-7-days, plan=<tier id>. The $250 link stops after 4 completed payments
// (restrictions.completed_sessions.limit = 4), matching the "4 spots left" tag.
const STRIPE_LIVE = process.env.VERCEL_ENV === 'production';
const stripeLink = (path: string) => `https://buy.stripe.com/${STRIPE_LIVE ? '' : 'test_'}${path}`;

export const claude7Days: Landing = {
  eyebrow: `Starts ${START_DATE}`,
  headline: 'Learn to use Claude ==properly== in 7 days',
  sub: 'Start 2027 knowing what you’re doing, with an AI setup built around your work.',
  meta: 'Video + text · Watch any time · From 30 min a day · No coding',
  cta: 'Join for $93',

  painsTitle: 'Where most people get stuck',
  // Each pain is named by 4+ of 9 competitor pages (Ben, Remy, gconf, 6 Maven courses).
  pains: [
    { lead: 'You use Claude like a search box', rest: 'and know it can do much more' },
    { lead: 'Answers look fine at first,', rest: 'but you’re still a long way from the result you needed' },
    { lead: 'You copy-paste between Claude and your other tools', rest: 'for the same tasks every week' },
    { lead: 'Skills and agents sound useful,', rest: 'but you don’t know where to start' },
  ],

  levelsTitle: '7 levels, one a day',
  levelsSub: 'I cut hundreds of guides down to one plan. A new lesson opens every morning, and by ==December 13== you have all of this.',
  levels: [
    { title: 'Set up', text: 'Claude knows your role, your style and your usual tasks.' },
    { title: 'Memory', text: 'Projects keep your files, decisions and preferences between chats.' },
    { title: 'Handing off tasks', text: 'Emails, research, documents and reports, with Claude writing the first draft.' },
    { title: 'Skills', text: 'Tasks you repeat every week run with one click.' },
    { title: 'Automation', text: 'Workflows run on a schedule, like a morning summary of your inbox.' },
    { title: 'Build without code', text: 'A simple website or internal tool, made by describing it.' },
    { title: 'Your AI system', text: 'Everything in one setup you’ll use every day.' },
  ],
  personal: {
    title: 'Your own tasks',
    text: 'Send me a task after you join. I’ll pick a few and record extra walkthroughs for everyone.',
  },

  author: {
    hello: 'Hi, I’m Arsenii',
    photo: '/arsenii-course.jpg',
    text: 'I’ve been building software for 8 years, in Big Tech and in startups, and I work with AI tools every day. I know how they work inside, so I can show you ==what matters== and leave out the rest, in plain language.',
    stats: [
      { value: '8 years', label: 'Big Tech, AI startups, entrepreneurship' },
      { value: 'UK Global Talent', label: 'Recognised by the UK for exceptional work in tech', flag: true },
      { value: '20+', label: 'people I’ve coached to senior roles and product launches' },
    ],
  },

  pricingTitle: 'Pick your plan',
  soldOut: 'Early bird with a 30-minute 1:1 call is sold out',
  tiers: [
    {
      id: 'early-bird',
      checkoutUrl: stripeLink('14AdR93JIcWXeTBcIKafS02'),
      name: 'Standard',
      price: '$93',
      features: [
        'All 7 levels, video + text',
        'Watch any time, at your own pace',
        'Ready-made Skills and prompts',
      ],
    },
    {
      id: 'personal-support',
      checkoutUrl: stripeLink('8x26oHeom9KLeTBeQSafS03'),
      name: 'With personal support',
      price: '$250',
      tag: '4 spots left',
      featured: true,
      features: [
        'Everything in Standard',
        'Chat with me during the course',
        'Two calls on your own cases: we build your workflow together',
      ],
      bonus: {
        label: 'Bonus course',
        title: 'Edit Videos with Claude',
        text: 'Hand it to your editor, or save yourself hours of editing every week.',
      },
    },
  ],
  terms: `One payment · Access by email on ${START_DATE} · Claude Pro (about $20 a month) is paid separately`,

  faq: [
    {
      q: 'Do I need to know how to code?',
      a: 'No. Everything happens in the regular Claude app. Even the tool on Level 6 is made by describing it.',
    },
    {
      q: 'Which Claude plan do I need?',
      a: 'Claude Pro, about $20 a month. Some of what we set up needs a paid plan.',
    },
    {
      q: 'What if I fall behind?',
      a: 'Once a level opens, it stays open. You can catch up any time.',
    },
    {
      q: 'Why Claude and not ChatGPT?',
      a: 'Claude is what I use at work every day, so that’s what I teach. Most of it carries over to other tools.',
    },
    {
      q: 'Can I do it on my phone?',
      a: 'You can watch the lessons on your phone. For setting things up, use a laptop.',
    },
  ],

  close: {
    title: 'Have your AI setup ready before the new year.',
    text: `7 levels, one a day, from ${START_DATE}.`,
  },
};
