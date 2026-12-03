import Image from 'next/image';
import { DocumentIcon, FolderIcon } from '../app/links/[course]/KitIcons';
import landing from '../app/links/[course]/landing.module.css';
import styles from './EditingSystemBanner.module.css';

export default function EditingSystemBanner({
  className = '',
  title = 'My complete editing system',
  compact = false,
}: {
  className?: string;
  title?: string;
  compact?: boolean;
}) {
  return (
    <section className={`${landing.close} ${styles.offer} ${compact ? styles.compact : ''} ${className}`} aria-labelledby="system-heading">
      <div className={styles.offerCopy}>
        <h2 id="system-heading">{title}</h2>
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
            src="/video-editing/page-01.jpg"
            alt=""
            width={536}
            height={760}
            sizes={compact ? '(max-width: 680px) 104px, 124px' : '(max-width: 680px) 122px, 148px'}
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
  );
}
