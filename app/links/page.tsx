import type { Metadata, Viewport } from 'next';
import styles from './links.module.css';
import { LinkCard, iconProps, type LinkItem } from './LinkCard';
import Cover from './resources/Cover';
import { popular } from './resources/resources';

export const metadata: Metadata = {
  title: 'Arsenii · Links',
  description: 'Big Tech engineer. Your shortcut to using AI like a pro.',
  alternates: { canonical: '/links' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

const links: LinkItem[] = [
  {
    title: 'My no-slop newsletter',
    href: 'https://askarsenii.kit.com/',
    tone: 'newsletter',
    external: true,
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7.5 8 5.5 8-5.5" />
      </svg>
    ),
  },
  {
    title: '1:1 session with me',
    sub: 'Bring an unclear problem → leave with a plan and AI workflows',
    href: 'https://tally.so/r/PR17EV',
    tone: 'blue',
    external: true,
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="6" width="13" height="12" rx="3" />
        <path d="m16 10.5 5-3v9l-5-3" />
      </svg>
    ),
  },
];

/** Affiliate links. Add a tool here only once its partner link is approved. */
const tools: LinkItem[] = [
  {
    title: 'Higgsfield',
    sub: 'Make images and videos with AI',
    // Terms: higgsfield.ai/affiliate, checked Dec 22, 2026
    offer: 'Up to 50% off for 3 hours after login with my link',
    href: 'https://higgsfield.ai?fpr=arsenii-bc4283',
    tone: 'logo',
    external: true,
    partner: true,
    // eslint-disable-next-line @next/next/no-img-element
    icon: <img src="/tools/higgsfield.png" alt="" />,
  },
  {
    title: 'Manychat',
    sub: 'Send links and reply to Instagram comments automatically',
    // Terms: the page the partner link opens, checked Dec 23, 2026
    offer: '30% off your first 3 months of Pro with my link',
    href: 'https://manychat.partnerlinks.io/uvixskrctlt9',
    tone: 'logo',
    external: true,
    partner: true,
    // eslint-disable-next-line @next/next/no-img-element
    icon: <img src="/tools/manychat.png" alt="" />,
  },
];

export default function LinksPage() {
  return (
    <main className={styles.page}>
      <header className={styles.profile}>
        <p className={styles.handle}>@ask.arsenii</p>
        <div className={styles.avatar}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/portrait.png" alt="Arsenii" />
        </div>
        <h1 className={`${styles.name} ${styles.profileName}`}>Arsenii Pomazkov</h1>
        <p className={styles.bio}>Big Tech engineer. Your shortcut to using AI like a pro</p>
        <a className={styles.email} href="mailto:hello@pomazkov.com">hello@pomazkov.com</a>
      </header>

      <ul className={styles.list}>
        <li>
          <a className={`${styles.link} ${styles.resources}`} href="/links/resources">
            <span className={`${styles.icon} ${styles.guide}`}>
              <svg {...iconProps}>
                <path d="M12 6c-2-2-5-2.5-9-2v14c4-.5 7 0 9 2 2-2 5-2.5 9-2V4c-4-.5-7 0-9 2Zm0 0v14" />
              </svg>
            </span>
            <span className={styles.text}>
              <span className={styles.title}>Free guides and resources</span>
            </span>
            <svg className={styles.arrow} {...iconProps} width={18} height={18}>
              <path d="M9 18l6-6-6-6" />
            </svg>
            <span className={styles.covers} aria-hidden="true">
              {popular.slice(0, 3).map((r) => (
                <span key={r.href} className={styles.sheet}>
                  <span className={styles.sheetTitle}>{r.title}</span>
                  <span className={styles.cover}>
                    <Cover href={r.href} />
                  </span>
                  <span className={styles.sheetLines}><i /><i /><i /></span>
                </span>
              ))}
            </span>
          </a>
        </li>
      </ul>

      <section className={styles.section}>
        <h2>Tools I use</h2>
        <ul className={styles.list}>
          {tools.map((tool) => <LinkCard key={tool.href} {...tool} />)}
        </ul>
        <p>Partner links: I may earn a commission if you sign up</p>
      </section>

      <section className={styles.section}>
        <h2>More from me</h2>
        <ul className={styles.list}>
          {links.map((link) => <LinkCard key={link.href} {...link} />)}
        </ul>
      </section>
    </main>
  );
}
