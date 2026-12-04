import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import shared from '../skills/skills.module.css';
import own from './jarvis.module.css';

const title = 'Set up your free Jarvis';
const description = 'Install OpenJarvis, a free AI assistant built by Stanford researchers, with a prompt for each step.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/jarvis' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/jarvis' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

/** Same hues as the other guides, deepened for the light background. */
const sections = [
  { id: 'install', mark: '1', name: 'Install it', subtitle: 'Claude Code does the setup for you.', tone: '#e0a100' },
  { id: 'apps', mark: '2', name: 'Connect your apps', subtitle: 'Let Jarvis read your email and calendar.', tone: '#7c4dff' },
  { id: 'memory', mark: '3', name: 'Teach it who you are', subtitle: 'It remembers your work and how you like answers.', tone: '#ea6a0a' },
  { id: 'briefing', mark: '4', name: 'Get a daily briefing', subtitle: 'Your email, calendar and news in one summary.', tone: '#0d9488' },
  { id: 'budget', mark: '5', name: 'Do your budget', subtitle: 'See your subscriptions and biggest expenses.', tone: '#db2777' },
  { id: 'voice', mark: '6', name: 'Turn on voice', subtitle: 'Talk to Jarvis instead of typing.', tone: '#2563eb' },
  { id: 'fix', mark: '?', name: 'Something broke?', subtitle: 'Paste the error and let Claude Code fix it.', tone: '#dc2626' },
];

const memoryFiles = [
  { name: 'USER.md', about: 'Who you are' },
  { name: 'MEMORY.md', about: 'What to remember' },
  { name: 'SOUL.md', about: 'How to behave' },
];

function Section({ id, children }: { id: string; children: ReactNode }) {
  const s = sections.find((section) => section.id === id)!;
  return (
    <section id={s.id} className={styles.feature} style={{ '--tone': s.tone } as CSSProperties}>
      <header className={styles.featureHead}>
        <h2>
          {s.mark !== '?' && <span className={styles.number}>{s.mark}. </span>}
          {s.name}
        </h2>
        <p className={styles.subtitle}>{s.subtitle}</p>
      </header>
      <div className={styles.featureBody}>{children}</div>
    </section>
  );
}

export default function JarvisPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          Set up your free <span>Jarvis</span>
        </h1>
        <p className={styles.lead}>
          OpenJarvis is a free, open-source assistant built by Stanford researchers. It runs on your own computer.
          Here’s how to set it up, with a prompt for each step.
        </p>

        <nav className={`${styles.toc} ${own.toc}`} aria-label="Contents">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} style={{ '--tone': s.tone } as CSSProperties}>
              <span>{s.mark}</span> {s.name}
            </a>
          ))}
        </nav>

        <div className={styles.features}>
          <Section id="install">
            <p>
              Open{' '}
              <a className={own.link} href="https://claude.com/download" target="_blank" rel="noopener noreferrer">
                Claude Code
              </a>{' '}
              and paste this:
            </p>
            <CopyPrompt
              trackAs="1. Install"
              title="Claude Code"
              text={`Install OpenJarvis on this computer. Follow the official guide:
https://open-jarvis.github.io/OpenJarvis/getting-started/install/

Check my memory and disk space first and pick the model that fits.
Turn analytics off. Ask me before changing any system setting.
When it’s installed, run "jarvis doctor", fix what fails and show me how to start it.`}
            />
            <p>No Claude Code? On Mac or Linux, paste this into Terminal:</p>
            <CopyPrompt
              trackAs="2. Install by hand"
              title="Terminal"
              text="curl -fsSL https://open-jarvis.github.io/OpenJarvis/install.sh | bash -s -- --no-analytics"
            />
            <p>
              Then type <code className={shared.code}>jarvis</code> to start chatting.
            </p>
            <div className={styles.tip}>
              <p className={styles.tipTitle}>Tip</p>
              <p>
                Jarvis uses a free local model by default. For smarter answers, connect Claude, ChatGPT or Gemini with
                an API key and pay for what you use.
              </p>
            </div>
          </Section>

          <Section id="apps">
            <p>
              Start with email and calendar. Add the rest later: Notion, Slack, Obsidian, Apple Notes, Spotify and more.
            </p>
            <CopyPrompt
              trackAs="3. Connect apps"
              title="Claude Code"
              text={`Connect my [Gmail] and [Apple Calendar] to OpenJarvis.
Use the simplest official method for each and walk me through it one step at a time.
Don’t ask me to paste passwords here. Show me where to enter them myself.
When you’re done, check that Jarvis can read one recent email and one event.`}
            />
          </Section>

          <Section id="memory">
            <p>Jarvis keeps what it knows about you in three text files. You can open and edit them any time.</p>
            <div className={own.files}>
              {memoryFiles.map((f) => (
                <div key={f.name} className={shared.kind}>
                  <p className={shared.kindName}>{f.name}</p>
                  <p className={shared.kindExample}>{f.about}</p>
                </div>
              ))}
            </div>
            <CopyPrompt
              trackAs="4. Memory interview"
              title="Claude Code"
              text={`Set up my OpenJarvis memory: USER.md, MEMORY.md and SOUL.md in ~/.openjarvis.
Interview me one question at a time: my work, my week, the people I mention most, and how I like my answers.
Keep each file short. Show me the text before you save it.`}
            />
          </Section>

          <Section id="briefing">
            <CopyPrompt
              trackAs="5. Daily briefing"
              title="Claude Code"
              text={`Set up the OpenJarvis morning digest with my email, calendar and news about [topics].
Run it once now so I can see it.
Then schedule it for [7:30] every weekday with my computer’s own scheduler.`}
            />
            <p>Want a fresh one right now? Run:</p>
            <CopyPrompt trackAs="6. Briefing now" title="Terminal" text="jarvis digest --fresh" />
          </Section>

          <Section id="budget">
            <p>Download a statement from your bank as a CSV file. Then start Jarvis with access to files:</p>
            <CopyPrompt
              trackAs="7. Start with files"
              title="Terminal"
              text="jarvis chat --agent orchestrator --tools file_read,code_interpreter"
            />
            <p>And ask:</p>
            <CopyPrompt
              trackAs="8. Budget"
              title="Jarvis"
              text={`Read [path to statement.csv]. Group my spending by category and use code for the totals.
Show me my subscriptions, my 5 biggest expenses and anything unusual.
If you’re not sure about a category, mark it with a question mark.`}
            />
          </Section>

          <Section id="voice">
            <CopyPrompt
              trackAs="9. Set up voice"
              title="Claude Code"
              text={`Set up voice for OpenJarvis with local speech recognition and the free Kokoro voice.
Test the microphone and the sound with me.`}
            />
            <p>Then talk to it:</p>
            <CopyPrompt trackAs="10. Voice chat" title="Terminal" text="jarvis chat --voice" />
          </Section>

          <Section id="fix">
            <CopyPrompt
              trackAs="11. Fix"
              title="Claude Code"
              text={`OpenJarvis isn’t working. Here’s what I did and what I see: [paste the error].
Run "jarvis doctor", check the official docs and GitHub issues, and fix it.
Tell me what you changed.`}
            />
            <p>
              Official site:{' '}
              <a className={own.link} href="https://openjarvis.stanford.edu/" target="_blank" rel="noopener noreferrer">
                openjarvis.stanford.edu
              </a>
            </p>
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
