import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import own from './niche.module.css';

const title = '5 niche Claude features';
const description = 'From a monthly recap to mods for Claude Code. Where to find each feature and a prompt to try it.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/niche-claude' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/niche-claude' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

type Path = {
  /** Small label before the path, e.g. "Older layout". */
  label?: string;
  steps: string[];
};

type Feature = {
  id: string;
  name: string;
  /** One sentence: what it gives you. */
  subtitle: string;
  intro: string[];
  /** Plan / where it works, shown next to "Where to find it". */
  plan: string;
  paths: Path[];
  /** Title of the prompt card. */
  promptTitle?: string;
  /** What to do before running the prompt. */
  tryNote?: string;
  prompt: string;
  tip?: ReactNode;
};

/** The five from the video, in the order they appear there. */
const features: Feature[] = [
  {
    id: 'recap',
    name: 'Monthly recap',
    subtitle: 'Your own Spotify Wrapped for Claude.',
    intro: [
      'See what you worked on, your most active day, your peak hour and a short story of your month. You can look back 1, 3, 6 or 12 months.',
    ],
    plan: 'Beta · Free, Pro, Max · memory on',
    paths: [
      { steps: ['Settings', 'Wellbeing'] },
      { label: 'Older layout', steps: ['Settings', 'Reflect'] },
    ],
    tryNote: 'Then, in a new chat:',
    prompt: `Look at our chats from the past month.
Find 3 tasks I keep doing by hand that you could do for me, and 1 thing I keep asking about but never finish.
For each one, tell me which feature to use (a project, a skill, a connector or a scheduled task) and the first prompt to try.`,
    tip: 'Incognito chats aren’t in the recap. If you don’t see it, check that Generate memory from chats is on in Settings › Your Claude.',
  },
  {
    id: 'apps',
    name: 'Install as app',
    subtitle: 'Anything Claude builds can live on your computer.',
    intro: [
      'Ask for a habit tracker, a budget or a small dashboard. Claude makes it as an artifact. One click, and it becomes an app on your Mac or Windows, with its own icon and window.',
      'Installed apps can send notifications, sit in the menu bar and use your connectors.',
    ],
    plan: 'Beta · Claude Desktop on Mac and Windows',
    paths: [{ steps: ['Open the artifact', 'Menu next to its name', 'Install as app'] }],
    prompt: `Build me a habit tracker as an artifact. I want to track [3 habits] every day.
Show this week as a grid I can tick, my current streak for each habit and a short note for each day.
Save my data so it’s still there when I open it tomorrow. Keep the design simple.`,
    tip: 'Docs, Slides and Sheets can’t be installed yet. An installed app opens only when you’re online and signed in to Claude.',
  },
  {
    id: 'duet',
    name: 'Claude Duet',
    subtitle: 'Claude writes to you first.',
    intro: [
      'Normal Claude waits for your message. Duet works in the background across your email, calendar and other apps, and comes to you: a request you missed, what needs you today, replies ready for you to approve.',
      'It asks before it sends, spends, signs or deletes anything. It’s an early preview, so it can still misjudge what’s urgent. Check its drafts.',
    ],
    plan: 'Waitlist · US, Pro and Max',
    paths: [{ steps: ['Join the Claude Duet waitlist', 'Open Duet on iPhone, Android or the web'] }],
    tryNote: 'Your first message to Duet:',
    prompt: `Here’s what I do: [my job in one line].
Every morning, tell me the 3 things that need me today and why.
Draft replies to emails that are waiting for my answer, but never send anything without my OK.
Don’t bother me about [newsletters, receipts, promo emails].`,
    tip: (
      <>
        No access yet? A scheduled task gives you a morning summary today. See{' '}
        <a className={own.link} href="/claude-at-100#tasks">
          Level up your Claude, #8
        </a>
        .
      </>
    ),
  },
  {
    id: 'parallel',
    name: 'Parallel tasks',
    subtitle: 'Split a big task into parts that run at the same time.',
    intro: [
      'In the Claude desktop app, ask Claude Code to split the work. Each part runs in its own session, and you get back only the finished results.',
      'Every part shows up in the sidebar. Click it to see what it did or to talk to it directly.',
    ],
    plan: 'Claude Code · desktop app',
    paths: [{ steps: ['Claude Desktop', 'Code', 'New session'] }],
    prompt: `I need to [make a landing page for my new product].
Split this into parts that don’t depend on each other and run each part in its own session at the same time.
Show me the plan first. When they’re done, give me a short summary of each part and tell me what I should check.`,
    tip: 'It works best when the parts don’t change the same files.',
  },
  {
    id: 'mods',
    name: 'Mods',
    subtitle: 'Change how Claude Code itself works and looks.',
    intro: [
      'A mod is a small piece of code that changes Claude Code: a warning before a risky action, a panel that shows how much memory is left, a new command.',
      'You don’t write it. You describe what you want, and Claude writes the mod, installs it and reloads it.',
    ],
    plan: 'Claude Code',
    paths: [{ steps: ['Any Claude Code session', 'Describe the mod you want'] }],
    prompt: `Make me a mod for Claude Code:
1. Before any command that deletes files, show a warning and wait for my OK.
2. Add a small panel that shows how much of your context is left in this session.
Tell me in one line what each part does, then install it.`,
    tip: (
      <>
        More ideas and examples are in the{' '}
        <a className={own.link} href="https://code.claude.com/docs/en/plugins/mods" target="_blank" rel="noopener noreferrer">
          official mods guide
        </a>
        .
      </>
    ),
  },
];

/** One colour per feature, deepened for the light background (same as /claude-at-100). */
const tones = ['#e0a100', '#7c4dff', '#ea6a0a', '#0d9488', '#db2777'];

/** Path as one quiet line: Settings › Wellbeing */
function PathLine({ steps }: { steps: string[] }) {
  return (
    <span className={styles.pathLine}>
      {steps.map((s, i) => (
        <span key={s}>
          {i > 0 && <span className={styles.sep} aria-hidden="true"> › </span>}
          {s}
        </span>
      ))}
    </span>
  );
}

/** Where to find it. Collapsed by default so the prompt stays the main thing. */
function WhereToFind({ plan, paths }: { plan: string; paths: Path[] }) {
  return (
    <details className={styles.turnOn}>
      <summary>
        <span className={styles.turnOnTitle}>Where to find it</span>
        <span className={styles.plan}>{plan}</span>
        <span className={styles.chevron} aria-hidden="true" />
      </summary>
      <ul className={styles.paths}>
        {paths.map((p) => (
          <li key={p.steps.join()}>
            {p.label && <span className={styles.pathLabel}>{p.label}: </span>}
            <PathLine steps={p.steps} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function FeatureBlock({ f, index }: { f: Feature; index: number }) {
  return (
    <section id={f.id} className={styles.feature} style={{ '--tone': tones[index] } as CSSProperties}>
      <header className={styles.featureHead}>
        <h2>
          <span className={styles.number}>{index + 1}.</span> {f.name}
        </h2>
        <p className={styles.subtitle}>{f.subtitle}</p>
      </header>

      <div className={styles.featureBody}>
        {f.intro.map((p) => <p key={p}>{p}</p>)}

        <div className={styles.actions}>
          <CopyPrompt
            trackAs={`${index + 1}. ${f.name}`}
            title={f.promptTitle ?? 'Prompt'}
            text={f.prompt}
            note={f.tryNote}
          />
          <WhereToFind plan={f.plan} paths={f.paths} />
        </div>

        {f.tip && (
          <div className={styles.tip}>
            <p className={styles.tipTitle}>Tip</p>
            <p>{f.tip}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function NicheClaudePage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          5 <span>niche</span> Claude features
        </h1>
        <p className={styles.lead}>
          From a monthly recap to mods for Claude Code. Each one is more niche than the last. For each: where to find
          it and a prompt to try it.
        </p>

        <nav className={`${styles.toc} ${own.toc}`} aria-label="Contents">
          {features.map((f, i) => (
            <a key={f.id} href={`#${f.id}`} style={{ '--tone': tones[i] } as CSSProperties}>
              <span>{i + 1}</span> {f.name}
            </a>
          ))}
        </nav>

        <div className={styles.features}>
          {features.map((f, i) => <FeatureBlock key={f.id} f={f} index={i} />)}
        </div>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
