import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import own from '../mac-cleaner/mac.module.css';
import retro from './retro.module.css';
import { installPrompt } from './skill';

const title = 'The retro skill';
const description = 'Run /retro after Claude gets something wrong, and it suggests rules and checks so the mistake doesn’t happen again.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/retro' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/retro' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

function Section({ mark, name, tone, children }: { mark: string; name: string; tone: string; children: ReactNode }) {
  return (
    <section className={styles.feature} style={{ '--tone': tone } as CSSProperties}>
      <header className={styles.featureHead}>
        <h2>
          <span className={styles.number}>{mark}.</span> {name}
        </h2>
      </header>
      <div className={styles.featureBody}>{children}</div>
    </section>
  );
}

function Where({ rows }: { rows: { label: string; steps: string[] }[] }) {
  return (
    <details className={styles.turnOn}>
      <summary>
        <span className={styles.turnOnTitle}>Using the Claude app?</span>
        <span className={styles.chevron} aria-hidden="true" />
      </summary>
      <ul className={styles.paths}>
        {rows.map((r) => (
          <li key={r.label}>
            <span className={styles.pathLabel}>{r.label}: </span>
            <span className={styles.pathLine}>
              {r.steps.map((s, i) => (
                <span key={s}>
                  {i > 0 && <span className={styles.sep} aria-hidden="true"> › </span>}
                  {s}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function RetroPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          Make Claude <span>learn</span> from its mistakes
        </h1>
        <p className={styles.lead}>
          The retro skill from my video. Run /retro after a chat where Claude got something wrong, and it suggests
          rules and checks so the mistake doesn’t happen again.
        </p>

        <div className={styles.features}>
          <Section mark="1" name="Install it" tone="#ea6a0a">
            <p>Paste this into Claude Code or the Claude app.</p>
            <CopyPrompt trackAs="1. Install" title="Prompt" text={installPrompt} previewParagraphs={2} />
            <Where
              rows={[
                { label: 'Turn on', steps: ['Customize', 'Skills', 'skill-creator'] },
                { label: 'It also needs', steps: ['Settings', 'Capabilities', 'Code execution and file creation'] },
              ]}
            />
          </Section>

          <Section mark="2" name="Run it" tone="#7c4dff">
            <p>At the end of a chat where something went wrong, type:</p>
            <CopyPrompt trackAs="2. /retro" title="Claude" text="/retro" />
            <p>You get a list of fixes, most serious first. Nothing changes until you pick:</p>
            <CopyPrompt trackAs="3. Apply" text="Apply 1 and 3. Skip 2." />
            <div className={styles.tip}>
              <p className={styles.tipTitle}>Same chat</p>
              <p>Retro reviews the chat it runs in, so run it before you start a new one.</p>
            </div>
          </Section>
        </div>

        <p className={retro.credit}>
          Adapted from{' '}
          <a
            className={own.link}
            href="https://github.com/mattpocock/skills/tree/main/skills/engineering/retro"
            target="_blank"
            rel="noopener noreferrer"
          >
            Matt Pocock’s retro skill
          </a>{' '}
          (MIT license).
        </p>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
