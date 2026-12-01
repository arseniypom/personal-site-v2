import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import ResourcesBackLink from '../../components/ResourcesBackLink';
import { DocumentIcon, FolderIcon } from '../links/[course]/KitIcons';
import landing from '../links/[course]/landing.module.css';
import styles from './tools.module.css';

const title = 'My AI Editing Shortlist';
const description = 'My picks for editing Reels, TikToks and Shorts.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ai-editing-tools' },
  openGraph: { title, description, url: '/ai-editing-tools', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

type Tool = {
  name: string;
  href: string;
  verdict: 'Must' | 'Use' | 'Maybe' | 'Skip';
  review: string;
  icon?: string;
};

const imagePath = '/video-editing';

const tools: Tool[] = [
  {
    name: 'Claude Desktop',
    href: 'https://claude.com/download',
    verdict: 'Must',
    review: 'Absolute beast for editing. It cuts every reel I post.',
    icon: 'claude-icon.jpg',
  },
  {
    name: 'Codex',
    href: 'https://openai.com/codex/',
    verdict: 'Maybe',
    review: 'Works fine. Claude gets what I mean more often.',
    icon: 'icon-codex.png',
  },
  {
    name: 'Edits',
    href: 'https://edits.instagram.com/desktop',
    verdict: 'Use',
    review: 'Where I’d start on a Mac. Free, with a built-in Claude connector.',
    icon: 'icon-edits.jpg',
  },
  {
    name: 'DaVinci Resolve',
    href: 'https://www.blackmagicdesign.com/products/davinciresolve',
    verdict: 'Use',
    review: 'My Windows pick. You get a pro editor for free. Connecting Claude takes a bit more work than in Edits.',
    icon: 'icon-davinci.png',
  },
  {
    name: 'Final Cut Pro',
    href: 'https://www.apple.com/final-cut-pro/',
    verdict: 'Maybe',
    review: 'It’s a paid pro editor and takes time to learn. I know it well, so I still use it sometimes.',
    icon: 'icon-fcp.png',
  },
  {
    name: 'CapCut Desktop',
    href: 'https://www.capcut.com/tools/desktop-video-editor',
    verdict: 'Maybe',
    review: 'The Codex MCP connector makes sense if you already use OpenAI. For Claude, I’d stick with Edits or DaVinci.',
    icon: 'icon-capcut.svg',
  },
  {
    name: 'Remotion',
    href: 'https://www.remotion.dev/',
    verdict: 'Use',
    review: 'Great for titles and animations you want to reuse across reels.',
  },
  {
    name: 'HyperFrames',
    href: 'https://github.com/heygen-com/hyperframes',
    verdict: 'Maybe',
    review: 'I’d stick with Remotion. My titles are already there, and a two-minute HyperFrames preview took three minutes to render.',
  },
  {
    name: 'ghost-editor',
    href: 'https://github.com/kurbaitaev/ghost-editor',
    verdict: 'Skip',
    review: 'Might work for a short, simple reel. I’d expect dead air and sparse graphics. Too rough for the look I’m after.',
  },
  {
    name: 'Descript',
    href: 'https://www.descript.com/',
    verdict: 'Maybe',
    review: 'Might suit a long interview. You can cut a whole answer by deleting it from the transcript.',
  },
  {
    name: 'OpusClip',
    href: 'https://www.opus.pro/',
    verdict: 'Skip',
    review: 'I’d use it to pull clips from a podcast. I shoot each reel from scratch.',
  },
  {
    name: 'Submagic',
    href: 'https://www.submagic.co/',
    verdict: 'Skip',
    review: 'Claude already captions my reels. I’d save the subscription.',
  },
];

export default function EditingToolsPage() {
  return (
    <div className={landing.page}>
      <main className={`${landing.main} ${styles.main}`}>
        <div className={styles.navigation}>
          <ResourcesBackLink />
        </div>

        <header className={landing.hero}>
          <h1 className={`${landing.h1} ${styles.title}`}>My AI Editing <mark className={landing.mark}>Shortlist</mark></h1>
          <p className={styles.byline}>
            <Image src="/arsenii-course.jpg" alt="" width={28} height={28} />
            @ask.arseny
          </p>
        </header>

        <table className={styles.reviews} role="table" aria-label="My verdicts on editing tools">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Tool</th>
              <th scope="col" role="columnheader">My take</th>
              <th scope="col" role="columnheader">Verdict</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {tools.map(tool => (
              <tr role="row" key={tool.name}>
                <th scope="row" role="rowheader">
                  <a className={styles.tool} href={tool.href}>
                    {tool.icon && <Image src={`${imagePath}/${tool.icon}`} alt="" width={32} height={32} />}
                    <span>{tool.name}</span>
                  </a>
                </th>
                <td role="cell" className={styles.opinion}>{tool.review}</td>
                <td role="cell" className={styles.result}>
                  <span className={styles.verdict} data-verdict={tool.verdict}>
                    {tool.verdict === 'Must' && <span aria-hidden="true">🔥 </span>}
                    {tool.verdict}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <section className={`${landing.close} ${styles.offer}`} aria-labelledby="system-heading">
          <div className={styles.offerCopy}>
            <h2 id="system-heading">My complete editing system</h2>
            <p>The guide and 140+ files behind every reel I edit with Claude.</p>
          </div>
          <div className={styles.kitPreview} role="img" aria-label="PDF guide, editing skill, prompts, style files and Remotion graphics">
            <div className={styles.kitStack}>
              <div className={styles.kitItem}>
                <FolderIcon className={styles.kitFolder} />
                <span>Editing skill</span>
              </div>
              <div className={styles.kitItem}>
                <DocumentIcon extension="md" className={styles.kitDocument} />
                <span>prompts.md</span>
              </div>
            </div>
            <div className={styles.kitItem}>
              <Image
                className={styles.offerCover}
                src={`${imagePath}/page-01.jpg`}
                alt=""
                width={536}
                height={760}
                sizes="(max-width: 680px) 122px, 148px"
              />
              <span>PDF guide</span>
            </div>
            <div className={styles.kitStack}>
              <div className={styles.kitItem}>
                <FolderIcon className={styles.kitFolder} />
                <span>Style files</span>
              </div>
              <div className={styles.kitItem}>
                <FolderIcon className={styles.kitFolder} />
                <span>Remotion</span>
              </div>
            </div>
          </div>
          <a className={`${landing.cta} ${styles.offerCta}`} href="/links/video-editing">
            Get the full system <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
    </div>
  );
}
