import ResourcesBackLink from '../../components/ResourcesBackLink';
import type { Metadata, Viewport } from 'next';
import guide from '../claude-at-100/guide.module.css';
import styles from './watchlist.module.css';

const title = 'The 2027 AI Watchlist';
const description = '7 videos to help you think, learn and work better with AI.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ai-watchlist' },
  openGraph: { title, description, url: '/ai-watchlist', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

type Video = {
  id: string;
  title: string;
  credit: string;
  description: string;
};

const videos: Video[] = [
  {
    id: '3lPnN8omdPA',
    title: 'How to Stop AI from Killing Your Critical Thinking',
    credit: 'Advait Sarkar · TED · 15 min',
    description: 'Learn how to use AI as a tool for thought rather than outsourcing your thinking to it.',
  },
  {
    id: 'kvZKl7eLSX8',
    title: 'How the Top 1% of Learners Use AI to Think Better',
    credit: 'Drew Bent · Anthropic · 18 min',
    description: 'Discover how advanced AI users approach learning and turn AI into an intellectual partner.',
  },
  {
    id: 'kzcI5F4tGiU',
    title: 'How I Use AI to Learn Things',
    credit: 'Eero Alvar · 19 min',
    description: 'A practical demonstration of how to build a personalized learning system that adapts to your knowledge, identifies gaps and helps you develop deeper understanding.',
  },
  {
    id: '9YMYVb1ASCg',
    title: 'The AI Skills Nobody Is Teaching (And Everyone Needs)',
    credit: 'Ethan Mollick & Simon Sinek · 58 min',
    description: 'Understand which skills matter in the age of AI and how to work with increasingly capable tools without losing your own judgment.',
  },
  {
    id: 'G2B0YWuJUgI',
    title: 'The Prompting Playbook',
    credit: 'Anthropic · 33 min',
    description: 'Learn practical prompting techniques directly from the people behind Claude. Improve how you communicate with AI and get more useful results.',
  },
  {
    id: 'YBH8rQv4aTQ',
    title: 'This Is How Kids Should Be Learning with AI',
    credit: 'Priya Lakhani · TED · 11 min',
    description: 'Understand why intellectual effort is essential for learning and how AI can challenge you instead of simply giving you answers. The same principles apply to adults.',
  },
  {
    id: 'sHHYVvG_C4Q',
    title: 'Wharton’s Top AI Professor: The Real AI Money Is Here',
    credit: 'Ethan Mollick · 53 min',
    description: 'Explore how to manage AI agents, preserve your expertise and take advantage of the opportunities AI creates for professionals and entrepreneurs.',
  },
];

const bonus: Video = {
  id: 'EWvNQjAaOHw',
  title: 'How I Use LLMs',
  credit: 'Andrej Karpathy',
  description: 'A practical walkthrough of how one of the leading minds in AI uses these tools in his everyday life.',
};

function VideoCard({ video, index }: { video: Video; index?: number }) {
  return (
    <article className={styles.card}>
      <a
        className={styles.video}
        href={`https://www.youtube.com/watch?v=${video.id}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-labelledby={`title-${video.id} watch-${video.id}`}
      >
        <div className={styles.cover}>
          {/* Serve the original YouTube thumbnail without loading a player. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
            alt=""
            width={1280}
            height={720}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
          <span className={styles.play} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M8 5.5v13L19 12z" />
            </svg>
          </span>
        </div>
        <div className={styles.details}>
          <p className={styles.credit}>{video.credit}</p>
          <h2 id={`title-${video.id}`}>{video.title}</h2>
          <p className={styles.description}>{video.description}</p>
          <span className={styles.watch} id={`watch-${video.id}`}>
            Watch on YouTube <span aria-hidden="true">↗</span>
          </span>
        </div>
      </a>
    </article>
  );
}

export default function WatchlistPage() {
  return (
    <main className={`${styles.page} ${guide.light}`}>
      <div className={guide.header}>
        <ResourcesBackLink />
      </div>
      <header className={styles.hero}>
        <h1 className={guide.title}>The 2027 AI <span>Watchlist</span></h1>
        <p className={guide.lead}>{description}</p>
      </header>

      <ol className={styles.grid} aria-label="Watchlist">
        {videos.map((video, index) => (
          <li key={video.id}>
            <VideoCard video={video} index={index} />
          </li>
        ))}
      </ol>

      <section className={styles.bonus} aria-labelledby="bonus-heading">
        <p className={styles.bonusHeading} id="bonus-heading">Bonus resource</p>
        <VideoCard video={bonus} />
      </section>
    </main>
  );
}
