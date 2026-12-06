import type { Metadata, Viewport } from 'next';
import styles from './links.module.css';
import { courses } from './courses';
import { LinkCard, iconProps, type LinkItem } from './LinkCard';

const listedCourses = courses.filter((course) => course.slug !== 'claude-7-days');

// Course order is shuffled per request so button position doesn't skew the fake-door test.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Arsenii · Links',
  description: 'Big Tech engineer. Your shortcut to using AI like a pro.',
  alternates: { canonical: '/links' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

const links: LinkItem[] = [
  {
    title: 'Free guides and resources',
    href: '/links/resources',
    tone: 'guide',
    icon: (
      <svg {...iconProps}>
        <path d="M12 6c-2-2-5-2.5-9-2v14c4-.5 7 0 9 2 2-2 5-2.5 9-2V4c-4-.5-7 0-9 2Zm0 0v14" />
      </svg>
    ),
  },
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

export default function LinksPage() {
  const ordered = Math.random() < 0.5 ? listedCourses : [...listedCourses].reverse();
  return (
    <main className={styles.page}>
      <header className={styles.profile}>
        <p className={styles.handle}>@ask.arsenii</p>
        <div className={styles.avatar}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/portrait.png" alt="Arsenii" />
        </div>
        <h1 className={`${styles.name} ${styles.profileName}`}>Arsenii Pomazkov</h1>
        <a className={styles.email} href="mailto:hello@pomazkov.com">hello@pomazkov.com</a>
        <p className={styles.bio}>Big Tech engineer. Your shortcut to using AI like a pro</p>
      </header>

      <ul className={styles.list}>
        {ordered.map((c) => (
          <li key={c.slug}>
            <a className={`${styles.link} ${styles.course} ${styles[c.tone]}`} href={`/links/${c.slug}`}>
              <span className={styles.text}>
                <span className={styles.title}>{c.buttonTitle ?? c.title}</span>
                <span className={styles.courseSub}>{c.buttonSub}</span>
              </span>
              <svg className={styles.arrow} {...iconProps} width={18} height={18}>
                <path d="M9 18l6-6-6-6" />
              </svg>
            </a>
          </li>
        ))}
        {links.map((link) => <LinkCard key={link.href} {...link} />)}
      </ul>
    </main>
  );
}
