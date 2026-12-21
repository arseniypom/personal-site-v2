import type { Metadata, Viewport } from 'next';
import { LinkCard, iconProps } from '../LinkCard';
import styles from '../links.module.css';

const title = 'Free guides and resources';
const description = 'Free guides, tool recommendations, project ideas and an AI watchlist.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/links/resources' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

const resources = [
  {
    title: 'The Apple design skill',
    sub: 'Find and fix what feels off in your app, using design rules from Apple’s talks',
    href: '/apple-design-skill',
  },
  {
    title: '5 new Claude features to try',
    sub: 'From phone widgets to your own apps, with something to try in each one',
    href: '/new-claude-features',
  },
  {
    title: 'The retro skill',
    sub: 'Turns Claude’s mistakes into rules and checks, so they don’t happen again',
    href: '/retro',
  },
  {
    title: 'Build your own Mac cleaner',
    sub: 'The app from my video, with the full prompt to build it in Claude',
    href: '/mac-cleaner',
  },
  {
    title: 'Nano Banana 3 prompts',
    sub: 'Every image from the video and carousel, with a prompt to paste into Gemini',
    href: '/nano-banana',
  },
  {
    title: '5 niche Claude features',
    sub: 'From a monthly recap to mods, with a prompt to try each one',
    href: '/niche-claude',
  },
  {
    title: 'Set up your free Jarvis',
    sub: 'A free AI assistant built by Stanford researchers, with a prompt for each step',
    href: '/jarvis',
  },
  {
    title: 'My AI Editing Shortlist',
    sub: 'My picks for editing Reels, TikToks and Shorts',
    href: '/ai-editing-tools',
  },
  {
    title: 'The 2027 AI Watchlist',
    sub: '7 videos to help you think, learn and work better with AI',
    href: '/ai-watchlist',
  },
  {
    title: 'Level up your Claude',
    sub: 'Set up eight Claude features with ready-to-copy prompts',
    href: '/claude-at-100',
  },
  {
    title: '5 levels of Claude skills',
    sub: 'Teach Claude to do a task your way, with a prompt for each level',
    href: '/skills',
  },
  {
    title: 'Prepare your setup for Opus 5.6',
    sub: 'Audit your instructions in Claude Desktop and Claude Code',
    href: '/prompt-audit',
  },
  {
    title: 'AI Project Ideas for Beginners',
    sub: 'Small projects people built with AI for work and home',
    href: '/ai-beginner-projects',
  },
  {
    title: 'AI Model Tier List',
    sub: 'Compare OpenAI and Anthropic models by intelligence and cost',
    href: '/ai-models',
  },
];

export default function ResourcesPage() {
  return (
    <main className={styles.page}>
      <header>
        <a className={styles.back} href="/links">
          <svg {...iconProps} width={16} height={16}>
            <path d="m14 18-6-6 6-6M8 12h12" />
          </svg>
          Back to links
        </a>
        <h1 className={styles.name}>{title}</h1>
      </header>

      <ul className={styles.list}>
        {resources.map((resource) => <LinkCard key={resource.href} {...resource} />)}
      </ul>
    </main>
  );
}
