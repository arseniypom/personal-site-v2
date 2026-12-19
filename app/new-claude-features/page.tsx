import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import niche from '../niche-claude/niche.module.css';
import own from './new-claude-features.module.css';

const title = '5 new Claude features to try';
const description = 'Widgets, your own apps, dictation, Apple Watch and design, with something to try in each one.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/new-claude-features' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/new-claude-features' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

type Path = {
  /** Small label before the path, e.g. "iPhone". */
  label: string;
  steps: string[];
};

type Feature = {
  id: string;
  name: string;
  /** One sentence: how it helps you. */
  subtitle: string;
  /** Official picture of the feature, shown before the text. */
  image: { src: string; alt: string };
  intro: string;
  /** Things other people made with it. */
  examples?: { image: { src: string; alt: string }; href: string; label: string };
  /** Shown above the prompt, e.g. keyboard shortcuts. */
  extra?: ReactNode;
  /** Where to paste the prompt. */
  tryNote?: string;
  /** Text to paste into Claude. */
  prompt?: string;
  /** Voice features: a line to say instead of a prompt to paste. */
  say?: { title: string; text: string };
  /** Steps to turn it on, if there are any. */
  setUp?: { paths: Path[]; help: { label: string; href: string }[] };
};

/** Shortcuts from the quick write help article. */
const shortcuts = [
  { action: 'Type what I say', mac: 'Right Command', win: 'Right Ctrl' },
  { action: 'Write it for me', mac: 'Right Command + Right Option', win: 'Right Ctrl + Right Shift' },
];

/** The five from the video, in the order they appear there. */
const features: Feature[] = [
  {
    id: 'widgets',
    name: 'Claude widgets',
    subtitle: 'Track anything from your phone’s home screen.',
    image: {
      src: '/new-claude-features/widget.webp',
      alt: 'Widget on a phone screen: the next meeting, a Join button and notes for it',
    },
    intro: 'Count push-ups, or see your next meeting with your notes and a Join button. Describe what you need in a chat and Claude builds the widget. To change it later, ask in the same chat.',
    tryNote: 'In the Claude app on your phone:',
    prompt: `Make me a push-up tracker widget for my home screen.
Show today’s count, my goal of [50] and my streak in days.
Add +5 and +10 buttons. Start from zero every morning.`,
    setUp: {
      paths: [
        { label: 'iPhone', steps: ['Touch and hold the Home Screen', 'Edit', 'Add Widget', 'Claude', 'Widgets', 'Choose your widget'] },
        { label: 'Android', steps: ['Open the widget’s card in the chat', 'Pick a size', 'Add to home screen'] },
        { label: 'You need', steps: ['iOS 26.4 or Android 12, or newer'] },
      ],
      help: [
        { label: 'iPhone', href: 'https://support.claude.com/en/articles/18999074' },
        { label: 'Android', href: 'https://support.claude.com/en/articles/18999073' },
      ],
    },
  },
  {
    id: 'apps',
    name: 'Personalized apps',
    subtitle: 'Make a small app that works the way you do.',
    image: {
      src: '/new-claude-features/install.webp',
      alt: 'Install as app in the artifact menu, next to the same artifact open in its own window',
    },
    intro: 'Describe a tool you need, like a timer with your own intervals. Claude builds it, and you install it on your computer with its own icon and window.',
    examples: {
      image: { src: '/new-claude-features/apps.webp', alt: 'Desktop with apps made in Claude: a body atlas, an image editor and a terminal' },
      href: 'https://claude.ai/artifact/9j53nCVcrSdZyCHtxUZkWJ',
      label: 'Try apps an Anthropic engineer made this way',
    },
    tryNote: 'In Claude Desktop:',
    prompt: `Make me a workout timer as an artifact. I want to install it as an app.
Start with [40] seconds of work, [20] seconds of rest and [5] rounds, and let me change these numbers.
Make the time big enough to read from across the room. Play a sound when it’s time to switch.`,
    setUp: {
      paths: [
        { label: 'Install', steps: ['Open the artifact', 'Menu under its name', 'Install as app', 'Install'] },
        { label: 'No such button?', steps: ['Look under Details, or update Claude Desktop'] },
        { label: 'Open it on Mac', steps: ['Applications', 'Claude Apps'] },
        { label: 'Open it on Windows', steps: ['Start menu', 'Claude Apps'] },
      ],
      help: [{ label: 'Install as app', href: 'https://support.claude.com/en/articles/18516354' }],
    },
  },
  {
    id: 'dictation',
    name: 'AI dictation anywhere',
    subtitle: 'Talk instead of typing in almost any app.',
    image: {
      src: '/new-claude-features/dictation.webp',
      alt: 'Dictation bar under an email: the spoken words appear in the draft',
    },
    intro: 'Hold a key and talk, and Claude types your words where the cursor is. With the second shortcut you say what you need, and Claude writes the text for you.',
    extra: (
      <dl className={own.keys}>
        {shortcuts.map((s) => (
          <div key={s.action}>
            <dt>{s.action}</dt>
            <dd>
              <span>Mac: <kbd>{s.mac}</kbd></span>
              <span>Windows: <kbd>{s.win}</kbd></span>
            </dd>
          </div>
        ))}
      </dl>
    ),
    say: {
      title: 'Open an email, hold the second shortcut and say',
      text: 'Reply that Thursday works, but ask if we can start at 11 instead of 10.',
    },
    setUp: {
      paths: [
        { label: 'In Claude Desktop', steps: ['Settings', 'Desktop app', 'Quick write', 'Dictate anywhere'] },
        { label: 'On Mac, also allow', steps: ['Accessibility and Microphone'] },
        { label: 'No such setting?', steps: ['Update Claude Desktop. Some accounts get it later'] },
      ],
      help: [{ label: 'Quick write', href: 'https://support.claude.com/en/articles/18981055' }],
    },
  },
  {
    id: 'watch',
    name: 'Claude for Apple Watch',
    subtitle: 'Ask Claude out loud when your hands are busy.',
    image: {
      src: '/new-claude-features/watch.webp',
      alt: 'Claude on an Apple Watch, with a microphone button',
    },
    intro: 'Handy at the gym or on a walk. With Wi-Fi or cellular on the watch, you don’t need your iPhone nearby.',
    say: {
      title: 'Tap New session and say',
      text: 'I did push-ups yesterday and I have 20 minutes today. What should I train?',
    },
    setUp: {
      paths: [
        { label: 'First time', steps: ['Update Claude on your iPhone', 'Sign in', 'Open Claude on your watch'] },
        { label: 'Not on your watch?', steps: ['Open the Watch app on your iPhone', 'Install Claude'] },
        { label: 'You need', steps: ['watchOS 26 or newer'] },
      ],
      help: [{ label: 'Apple Watch', href: 'https://support.claude.com/en/articles/18637277-use-claude-for-apple-watch' }],
    },
  },
  {
    id: 'design',
    name: 'Design inside the chat',
    subtitle: 'Get a poster or a landing page without a designer.',
    image: {
      src: '/new-claude-features/design.webp',
      alt: 'A chat with the request “Design a holiday window sign for the store” and the finished sign next to it',
    },
    intro: 'The design opens next to your chat. Click any part of it to comment on what to fix, or ask for bigger changes in the chat.',
    tryNote: 'In any chat. On your phone, open the result in Artifacts.',
    prompt: `Design a landing page for [my 30-day push-up challenge].
It’s for [people who sit at a desk all day and haven’t trained in a year].
Put the sign-up button at the top. Below it, explain [how the challenge works] and show [the plan for week one].
Show me 2 different layouts first, and I’ll pick one.`,
  },
];

/** One colour per feature, same as /niche-claude. */
const tones = ['#e0a100', '#7c4dff', '#ea6a0a', '#0d9488', '#db2777'];

/** All pictures are 16:9. */
function Picture({ src, alt }: { src: string; alt: string }) {
  return <img className={own.picture} src={src} alt={alt} width={1400} height={788} loading="lazy" />;
}

/** How to set it up. Collapsed by default so the prompt stays the main thing. */
function SetUp({ paths, help }: NonNullable<Feature['setUp']>) {
  return (
    <details className={styles.turnOn}>
      <summary>
        <span className={styles.turnOnTitle}>Set it up</span>
        <span className={styles.chevron} aria-hidden="true" />
      </summary>
      <ul className={styles.paths}>
        {paths.map((p) => (
          <li key={p.label}>
            <span className={styles.pathLabel}>{p.label}{p.label.endsWith('?') ? ' ' : ': '}</span>
            <span className={styles.pathLine}>
              {p.steps.map((s, i) => (
                <span key={s}>
                  {i > 0 && <span className={styles.sep} aria-hidden="true"> › </span>}
                  {s}
                </span>
              ))}
            </span>
          </li>
        ))}
        <li>
          <span className={styles.pathLabel}>Official guide: </span>
          {help.map((h, i) => (
            <span key={h.href}>
              {i > 0 && ', '}
              <a className={niche.link} href={h.href} target="_blank" rel="noopener noreferrer">{h.label}</a>
            </span>
          ))}
        </li>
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
        <Picture {...f.image} />
        <p>{f.intro}</p>
        {f.extra}

        <div className={styles.actions}>
          {f.prompt && <CopyPrompt trackAs={`${index + 1}. ${f.name}`} text={f.prompt} note={f.tryNote} />}
          {f.say && (
            <div className={`${styles.prompt} ${own.say}`}>
              <div className={styles.promptBar}>
                <span className={styles.promptTitle}>{f.say.title}</span>
              </div>
              <p className={styles.promptText}>{f.say.text}</p>
            </div>
          )}
          {f.setUp && <SetUp {...f.setUp} />}
        </div>

        {f.examples && (
          <a className={own.examples} href={f.examples.href} target="_blank" rel="noopener noreferrer">
            <Picture {...f.examples.image} />
            <span>{f.examples.label}</span>
          </a>
        )}
      </div>
    </section>
  );
}

export default function PushPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${niche.title}`}>
          5 <span>new</span> Claude features to try
        </h1>
        <nav className={`${styles.toc} ${niche.toc}`} aria-label="Contents">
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
        <div>Made by me &copy;2026. Images: Anthropic</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
