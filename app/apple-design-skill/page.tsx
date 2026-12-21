import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import own from '../mac-cleaner/mac.module.css';
import apple from './apple-design-skill.module.css';

const title = 'The Apple design skill';
const description = 'Install a free skill with design rules from Apple’s talks, then have Claude find and fix what feels off in your app.';

const repo = 'https://github.com/emilkowalski/skills';
const skillUrl = `${repo}/tree/main/skills/apple-design`;
/** Unmodified copy of the skill plus its MIT license, for the Claude app, which only takes a ZIP. */
const zip = '/apple-design-skill/apple-design.zip';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/apple-design-skill' },
  openGraph: { type: 'website', locale: 'en_US', title, description, url: '/apple-design-skill' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

const installPrompt = `Install the apple-design skill from ${repo} so it works in all my projects. Run:
npx skills@latest add emilkowalski/skills --skill apple-design -g -a claude-code -y

If that fails, download skills/apple-design/SKILL.md from the same repo and save it as ~/.claude/skills/apple-design/SKILL.md.
When you’re done, check that the file is there.`;

const auditPrompt = `/apple-design Audit the UI of this app against the skill. Don’t change anything yet.

Go through every screen. If you can run the app, click through it at desktop and phone size.
Check how buttons react to a press, how menus and panels open and close, dragging, text sizes and spacing, and whether text is readable over blur.

Give me a numbered list of up to 10 problems, most noticeable first. For each one:
- where it is: the screen and the file
- what I’d notice when I use the app
- which rule it breaks
- how you’d fix it

Skip rules that don’t apply to this app.`;

const fixPrompt = `Fix [1, 2 and 4]. Save the current version in git first, so I can go back.
Keep my colors, texts and features as they are.
After each fix, open the app and check that it works. Then tell me what to click to see the difference.`;

const onePrompt = `/apple-design [The side menu] feels wrong: [it slides in from the right but disappears downwards].
Find the cause and fix it. Then check if the same problem shows up anywhere else in the app.`;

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

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={own.link} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Steps({ label, steps }: { label: string; steps: string[] }) {
  return (
    <li>
      <span className={styles.pathLabel}>{label}{label.endsWith('?') ? ' ' : ': '}</span>
      <span className={styles.pathLine}>
        {steps.map((s, i) => (
          <span key={s}>
            {i > 0 && <span className={styles.sep} aria-hidden="true"> › </span>}
            {s}
          </span>
        ))}
      </span>
    </li>
  );
}

export default function AppleDesignSkillPage() {
  return (
    <div className={`${styles.page} ${styles.light}`}>
      <header className={styles.header}>
        <ResourcesBackLink />
      </header>

      <main>
        <h1 className={`${styles.title} ${own.title}`}>
          Make your app feel <span>premium</span>
        </h1>
        <p className={styles.lead}>
          The apple-design skill gives Claude design rules from Apple’s own talks. Use it to find and fix what feels off
          in an app you already have.
        </p>

        <div className={styles.features}>
          <Section mark="1" name="Install the skill" tone="#ea6a0a">
            <p>
              Paste this into Claude Code. The skill is free, and you can{' '}
              <Out href={skillUrl}>read it on GitHub</Out> first.
            </p>
            <div className={styles.actions}>
              <CopyPrompt trackAs="1. Install" text={installPrompt} />
              <details className={styles.turnOn}>
                <summary>
                  <span className={styles.turnOnTitle}>Not using Claude Code?</span>
                  <span className={styles.chevron} aria-hidden="true" />
                </summary>
                <ul className={styles.paths}>
                  <li>
                    <a className={own.link} href={zip} download>
                      Download the skill as a ZIP
                    </a>
                    {' '}and add it to the Claude app
                  </li>
                  <Steps label="Add it" steps={['Plugins', 'Add', 'Upload plugin']} />
                  <Steps label="No Plugins in the sidebar?" steps={['Customize', 'Skills', '+', 'Create skill', 'Upload a skill']} />
                  <Steps label="It also needs" steps={['Settings', 'Capabilities', 'Code execution and file creation']} />
                </ul>
              </details>
            </div>
          </Section>

          <Section mark="2" name="Audit your app" tone="#7c4dff">
            <p>
              Open your app’s folder in Claude Code and paste this. If you built the app in a Claude chat, use that chat.
            </p>
            <CopyPrompt trackAs="2. Audit" text={auditPrompt} />
            <div className={styles.tip}>
              <p className={styles.tipTitle}>No /apple-design command?</p>
              <p>Start a new chat. Claude may not see a skill you’ve just installed until then.</p>
            </div>
          </Section>

          <Section mark="3" name="Fix what you pick" tone="#0d9488">
            <p>Try the problems from the list in your app first, then choose the ones that bother you.</p>
            <CopyPrompt trackAs="3. Fix" text={fixPrompt} />
          </Section>

          <Section mark="4" name="Fix one thing" tone="#db2777">
            <p>
              When a single part still feels off, say what happens on the screen. Claude can do more with that than with
              “make it look premium”.
            </p>
            <CopyPrompt trackAs="4. One thing" text={onePrompt} />
          </Section>
        </div>

        <p className={apple.credit}>
          Skill by <Out href={repo}>Emil Kowalski</Out> (MIT license), based on Apple’s WWDC talks. Not an official Apple
          product.
        </p>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
