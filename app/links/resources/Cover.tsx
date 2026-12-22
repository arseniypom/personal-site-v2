import { iconProps } from '../LinkCard';
import styles from './cover.module.css';

/* eslint-disable @next/next/no-img-element */

const editingIcons = [
  'claude-icon.jpg', 'icon-edits.jpg', 'icon-davinci.png',
  'icon-fcp.png', 'icon-capcut.svg', 'icon-codex.png',
];

/** Card pictures by resource address. A resource without its own picture gets the plain yellow tile. */
export default function Cover({ href }: { href: string }) {
  switch (href) {
    case '/mac-cleaner':
      return <img className={styles.photo} src="/mac-cleaner/cover.webp" alt="" />;

    case '/new-claude-features':
      return <img className={`${styles.photo} ${styles.center}`} src="/new-claude-features/watch.webp" alt="" />;

    case '/apple-design-skill':
      return (
        <span className={`${styles.tile} ${styles.sky}`}>
          <span className={styles.panel}>
            <span className={styles.control}><i className={styles.label} /><i className={styles.toggle} /></span>
            <span className={styles.control}><i className={styles.slider} /></span>
            <span className={styles.control}><i className={styles.button} /></span>
          </span>
        </span>
      );

    case '/prompt-audit':
      return (
        <span className={`${styles.tile} ${styles.green}`}>
          <span className={styles.sheet}>
            {[78, 60, 70].map((width, i) => (
              <span key={width} className={styles.line}>
                <svg {...iconProps} strokeWidth={3.5}>
                  <path d={i === 1 ? 'M6 6l12 12M18 6 6 18' : 'm5 12.5 4.5 4.5L19 7.5'} />
                </svg>
                <i style={{ width: `${width}%` }} />
              </span>
            ))}
          </span>
        </span>
      );

    case '/ai-models':
      return (
        <span className={`${styles.tile} ${styles.dark}`}>
          <span className={styles.tiers}>
            {[['S', 72], ['A', 52], ['B', 34]].map(([tier, width]) => (
              <span key={tier} className={styles.tier}>
                <b>{tier}</b>
                <i style={{ width: `${width}%` }} />
              </span>
            ))}
          </span>
        </span>
      );

    case '/jarvis':
      return (
        <span className={`${styles.tile} ${styles.orange}`}>
          <span className={styles.wave}>
            {[30, 58, 86, 48, 100, 66, 90, 44, 26].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}
          </span>
        </span>
      );

    case '/ai-editing-tools':
      return (
        <span className={`${styles.tile} ${styles.purple}`}>
          <span className={styles.icons}>
            {editingIcons.map((icon) => <img key={icon} src={`/video-editing/${icon}`} alt="" />)}
          </span>
        </span>
      );

    default:
      return (
        <span className={`${styles.tile} ${styles.yellow}`}>
          <svg {...iconProps} width="28%" height="28%" strokeWidth={1.75}>
            <path d="M12 6c-2-2-5-2.5-9-2v14c4-.5 7 0 9 2 2-2 5-2.5 9-2V4c-4-.5-7 0-9 2Zm0 0v14" />
          </svg>
        </span>
      );
  }
}
