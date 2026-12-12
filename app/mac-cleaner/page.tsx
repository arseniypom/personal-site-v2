import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import Demo from './Demo';
import own from './mac.module.css';
import { buildPrompt } from './prompt';

const title = 'Build your own Mac cleaner';
const description = 'The full prompt for the Mac cleaner app from my video, and how to install it with Claude.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/mac-cleaner' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/mac-cleaner' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

/** Same hues as the other guides, deepened for the light background. */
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

export default function MacCleanerPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          Build your own <span>Mac cleaner</span>
        </h1>
        <p className={styles.lead}>
          The app from my video. Claude builds it from one prompt, and you install it on your Mac with one click.
        </p>

        <figure className={own.demo}>
          <Demo />
        </figure>

        <div className={styles.features}>
          <Section mark="1" name="Prompt" tone="#ea6a0a">
            <p>
              Paste it into a new chat in the{' '}
              <a className={own.link} href="https://claude.com/download" target="_blank" rel="noopener noreferrer">
                Claude app for Mac
              </a>
              .
            </p>
            <CopyPrompt trackAs="1. Build" title="Prompt" text={buildPrompt} previewParagraphs={3} />
          </Section>

          <Section mark="2" name="Install it" tone="#7c4dff">
            <ol className={own.steps}>
              <li>
                When the app is ready, press <b>Install</b> in it. You can also open the menu next to its title and
                choose <b>Install as app</b>.
              </li>
              <li>
                Open Free Space, press <b>Scan</b> and allow full access, so it can read your disk and move junk to the
                Trash.
              </li>
            </ol>
            <div className={styles.tip}>
              <p className={styles.tipTitle}>No install option?</p>
              <p>Update Claude: click Claude in the menu bar, then Check for Updates.</p>
            </div>
          </Section>

          <Section mark="3" name="Clean your Mac" tone="#0d9488">
            <p>
              Press Clean, then look through the Trash before you empty it. You get the space back once it’s empty, and
              everything in it is gone for good.
            </p>
          </Section>

          <Section mark="4" name="Something broke?" tone="#db2777">
            <p>Paste this into the same chat:</p>
            <CopyPrompt
              trackAs="2. Fix"
              title="Prompt"
              text={`Free Space has a problem: [what you did and what you saw].
Find the cause and fix it. Keep the safety rules from my first message, and check the Clean flow again before you finish.`}
            />
          </Section>
        </div>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
