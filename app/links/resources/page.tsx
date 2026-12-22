import type { Metadata, Viewport } from 'next';
import { iconProps } from '../LinkCard';
import styles from '../links.module.css';
import ResourceBrowser from './ResourceBrowser';
import own from './resources.module.css';

const title = 'Free guides and resources';
const description = 'Free guides, tool recommendations, project ideas and an AI watchlist.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/links/resources' },
};
export const viewport: Viewport = { themeColor: '#fbf7f1', colorScheme: 'light' };

export default function ResourcesPage() {
  return (
    <main className={`${styles.page} ${own.page}`}>
      <header>
        <a className={styles.back} href="/links">
          <svg {...iconProps} width={16} height={16}>
            <path d="m14 18-6-6 6-6M8 12h12" />
          </svg>
          Back to links
        </a>
        <h1 className={`${styles.name} ${own.title}`}>{title}</h1>
      </header>

      <ResourceBrowser />
    </main>
  );
}
