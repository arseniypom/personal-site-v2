import type { CSSProperties, ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import CopyPrompt from '../claude-at-100/CopyPrompt';
import styles from '../claude-at-100/guide.module.css';
import own from './skills.module.css';
import { START_DATE } from '../links/claude-7-days';

export const metadata: Metadata = {
  title: '5 levels of Claude skills',
  description: 'Five levels of using Claude skills, each with a prompt to copy.',
  alternates: { canonical: '/skills' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: '5 levels of Claude skills',
    description: 'A skill teaches Claude one job your way. Five levels, each with a prompt to copy.',
    url: '/skills',
  },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

const levels = [
  { id: 'write', name: 'Create skills with Claude', gives: 'Skill Creator turns a short description into a working skill.' },
  { id: 'save', name: 'Turn a chat into a skill', gives: 'One chat with your corrections becomes a skill.' },
  { id: 'learn', name: 'Improve your skills', gives: 'The skill turns on by itself and improves after each run.' },
  { id: 'library', name: 'Use more kinds of skills', gives: 'Skills for your data and brand, plus checked skills from others.' },
  { id: 'agents', name: 'Replace agents with skills', gives: 'One Claude with many skills does the work of separate agents.' },
];

/** Same hues as the other guides, deepened for the light background. */
const tones = ['#e0a100', '#7c4dff', '#ea6a0a', '#0d9488', '#db2777'];

const kinds = [
  { name: 'Steps', example: 'How you write a weekly status update' },
  { name: 'Knowledge', example: 'Where your customer data lives and what each source is for' },
  { name: 'Brand', example: 'Your colours, fonts and tone for every deck and PDF' },
  { name: 'Definition', example: 'What “done” or “urgent” means in your business' },
  { name: 'One-liner', example: '“Interview me about my plan, one question at a time”' },
];

const sources = [
  { label: '“Don’t Build Agents, Build Skills Instead”, Barry Zhang and Mahesh Murag, Anthropic', href: 'https://www.youtube.com/watch?v=CEvIs9y1uog' },
  { label: 'Anthropic docs: Skills overview', href: 'https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview' },
  { label: 'Anthropic docs: Skill best practices', href: 'https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices' },
  { label: 'Claude Code docs: Skills', href: 'https://code.claude.com/docs/en/skills' },
  { label: 'Use skills in Claude', href: 'https://support.claude.com/en/articles/12512180' },
  { label: 'Record a skill', href: 'https://support.claude.com/en/articles/12512198' },
  { label: 'The skills directory', href: 'https://support.claude.com/en/articles/14328846' },
  { label: 'Anthropic’s free skills on GitHub', href: 'https://github.com/anthropics/skills' },
  { label: 'Boris Cherny on Y Combinator: “We Cut 80% of Claude Code’s Prompt”', href: 'https://www.youtube.com/watch?v=qyPCVqFUyDo' },
];

function Code({ children }: { children: ReactNode }) {
  return <code className={own.code}>{children}</code>;
}

/** Where to find it. Collapsed by default so the prompt stays the main thing. */
function Where({ plan, rows }: { plan?: string; rows: { label: string; steps: string[] }[] }) {
  return (
    <details className={styles.turnOn}>
      <summary>
        <span className={styles.turnOnTitle}>Where</span>
        {plan && <span className={styles.plan}>{plan}</span>}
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

function Tip({ children }: { children: ReactNode }) {
  return (
    <div className={styles.tip}>
      <p className={styles.tipTitle}>Tip</p>
      <p>{children}</p>
    </div>
  );
}

function Level({ index, children }: { index: number; children: ReactNode }) {
  const l = levels[index];
  return (
    <section id={l.id} className={styles.feature} style={{ '--tone': tones[index] } as CSSProperties}>
      <header className={styles.featureHead}>
        <h2>
          <span className={styles.number}>{index + 1}.</span> {l.name}
        </h2>
      </header>
      <div className={styles.featureBody}>{children}</div>
    </section>
  );
}

export default function SkillsPage() {
  return (
    <div className={`${styles.page} ${own.light}`}>
      <header className={styles.header}>
        <a className={styles.brand} href="/">
          <span>Arsenii</span>, Software Engineer
        </a>
      </header>

      <main>
        <h1 className={styles.title}>
          5 levels of Claude <span>skills</span>
        </h1>

        <nav className={own.levels} aria-label="Levels">
          <ol>
            {levels.map((l, i) => (
              <li key={l.id} style={{ '--tone': tones[i] } as CSSProperties}>
                <a href={`#${l.id}`}>
                  <span className={own.num}>{i + 1}</span>
                  <span className={own.name}>{l.name}</span>
                  <span className={own.gives}>{l.gives}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.features}>
          <Level index={0}>
            <div className={styles.actions}>
              <CopyPrompt trackAs="1. Install Skill Creator" title="Claude Code" text="/plugin install skill-creator@claude-plugins-official" />
              <Where
                plan="All plans"
                rows={[
                  { label: 'Claude app', steps: ['Customize', 'Skills', 'Switch on skill-creator'] },
                  { label: 'It also needs', steps: ['Settings', 'Capabilities', 'Code execution and file creation'] },
                ]}
              />
            </div>
            <CopyPrompt
              trackAs="2. First skill"
              note="Attach 2–3 results you liked:"
              text={`Use Skill Creator to make me a skill for [the job, in two or three sentences].
Copy the structure and tone of the attached examples.`}
            />
            <CopyPrompt
              trackAs="3. Find first skills"
              note="Not sure which skill to make first:"
              text={`Look through my recent chats and what you remember about my work.
Find 5 tasks I repeat, where I explain the same things or make the same corrections.
For each, say what the skill would do and how much time it would save. Sort by time saved and don’t create anything yet.`}
            />
            <Tip>One skill per job. If the description needs two “and”s, split it into two skills.</Tip>
          </Level>

          <Level index={1}>
            <p>Do the task with Claude once and correct it as you go: “shorter”, “no prices in the first email”. Each correction becomes a rule.</p>
            <CopyPrompt
              trackAs="4. Chat to skill"
              title="At the end of the chat"
              text={`Use Skill Creator to turn what we just did into a skill called [name].
Treat every correction I made as a rule.
Show me the skill before saving and point out any rule I didn’t actually say.`}
            />
            <p>For jobs you do by clicking through websites, record your screen on a Mac instead and say why you click each button.</p>
            <Where
              plan="Pro, Max, Ultra, Team · Mac only · up to ~10 min"
              rows={[
                { label: 'Claude for Mac', steps: ['+ in the message box', 'Record a skill', 'Start recording', 'Done'] },
              ]}
            />
          </Level>

          <aside className={own.course} aria-label="Course">
            <div>
              <p className={own.courseEyebrow}>Course · Starts {START_DATE}</p>
              <h2>
                Learn to use Claude <mark>properly</mark> <span className={own.courseDuration}>in 7 days</span>
              </h2>
              <p>Setup, memory, Skills and automations, one level a day. From 30 minutes a day, no code.</p>
            </div>
            <a className={own.courseCta} href="/links/claude-7-days">
              See the course
            </a>
          </aside>

          <Level index={2}>
            <p>Claude picks a skill by its description alone. A good one says what the skill does and the words you use when you need it.</p>
            <div className={own.compare}>
              <div className={`${own.card} ${own.before}`}>
                <p className={own.cardTitle}>Weak</p>
                <p className={own.cardText}>Helps with proposals.</p>
              </div>
              <div className={`${own.card} ${own.after}`}>
                <p className={own.cardTitle}>Strong</p>
                <p className={own.cardText}>
                  Turns sales call notes into a one-page client proposal in our layout. Use when I share call notes or say
                  “proposal” or “quote”.
                </p>
              </div>
            </div>
            <CopyPrompt
              trackAs="5. Description review"
              text={`Read the descriptions of all my skills. Flag the ones that are vague or overlap with each other.
For each, write a better description that says what the skill does and the words I’d use to ask for it.`}
            />
            <CopyPrompt
              trackAs="6. Lessons"
              title="At the end of each chat that used a skill"
              text={`Update the [name] skill with what I corrected in this chat.
If a correction applies every time, put it into the steps. If it’s an edge case, add it as one line in a “Lessons” section.
Show me what changed before saving.`}
            />
            <Tip>
              Keep <Code>SKILL.md</Code> under 500 lines, Anthropic’s own limit. Put long examples in separate files in the
              skill folder and link them from <Code>SKILL.md</Code>.
            </Tip>
          </Level>

          <Level index={3}>
            <div className={own.kinds}>
              {kinds.map((k) => (
                <div key={k.name} className={own.kind}>
                  <p className={own.kindName}>{k.name}</p>
                  <p className={own.kindExample}>{k.example}</p>
                </div>
              ))}
            </div>
            <p>To make one, tell Skill Creator the kind and the topic. Ready-made skills can run code on your computer, so check them before installing:</p>
            <div className={styles.actions}>
              <CopyPrompt
                trackAs="7. Find and check"
                text={`Find 5 skills on [skills.sh] that fit my work: [what I do, in one line].
Read every file in each one and tell me in plain English what it does. Flag anything that sends my data out, runs commands, deletes files or asks for passwords.
Recommend for each: install, install with changes, or skip.`}
              />
              <Where
                rows={[
                  { label: 'Claude app', steps: ['Customize', 'Skills', '+', 'Browse skills'] },
                  { label: 'Free from Anthropic', steps: ['github.com/anthropics/skills'] },
                ]}
              />
            </div>
            <CopyPrompt
              trackAs="8. Adapt skill"
              note="Skills from the Claude directory are view-only. This makes your own copy:"
              text={`Make my own version of the [name] skill for how I work: my tools, my files and my tone.
Remove what doesn’t apply to me and show me the differences.`}
            />
          </Level>

          <Level index={4}>
            <p>Most “agents” people build are three parts you can add to the Claude you already use:</p>
            <div className={own.formula} aria-label="Skill plus connector plus schedule equals an agent">
              <span className={own.term}>
                <strong>Skill</strong>how to do the job
              </span>
              <span className={own.op} aria-hidden="true">+</span>
              <span className={own.term}>
                <strong>Connector</strong>email, calendar, CRM
              </span>
              <span className={own.op} aria-hidden="true">+</span>
              <span className={own.term}>
                <strong>Schedule</strong>every Monday at 9
              </span>
              <span className={own.op} aria-hidden="true">=</span>
              <span className={`${own.term} ${own.result}`}>
                <strong>Agent</strong>
              </span>
            </div>
            <CopyPrompt
              trackAs="9. Agents to skills"
              note="List or attach your projects, custom GPTs, agent folders and saved prompts:"
              text={`Here are the agents, projects and saved prompts I use.
For each, decide: make it a skill, merge it into an existing skill, keep it as a project (if it’s mostly files about one client or topic) or delete it.
For each new skill, name the connector and schedule it needs. Put it in a table, most used first. Don’t change anything yet.`}
            />
            <h3 className={own.h3}>Every few months: test without skills</h3>
            <p>Newer models can outgrow rules written for older ones. Boris Cherny, who created Claude Code, recommends this check.</p>
            <CopyPrompt
              trackAs="10. No-skills test"
              note="Do the task in a chat with skills off, then paste that result into a chat with the skill on:"
              text={`Here is a result made without my [name] skill. Do the same task with the skill and compare the two.
If the version without the skill is better anywhere, list the rules in the skill that caused it and suggest removing them.`}
            />
            <CopyPrompt
              trackAs="11. Disable skills"
              title="Terminal"
              note="Or start Claude Code with every skill and command off:"
              text="claude --disable-slash-commands"
            />
          </Level>
        </div>

        <details className={own.sources}>
          <summary>Sources</summary>
          <ul>
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p>Menu names checked on 29 November 2026. If a button is named differently in your app, look for the closest match.</p>
        </details>
      </main>

      <footer className={styles.footer}>
        <div>Made by me &copy;2026</div>
        <a href="/">pomazkov.com</a>
      </footer>
    </div>
  );
}
