import { iconProps } from '../LinkCard';
import Cover from './Cover';
import type { Resource } from './resources';
import styles from './resources.module.css';

/**
 * wide: picture on the left. trio: the same on a phone, three upright cards in a row on larger screens.
 */
export default function Cards({ items, layout }: { items: Resource[]; layout?: 'wide' | 'trio' }) {
  return (
    <ul className={layout ? `${styles.cards} ${styles[layout]}` : styles.cards}>
      {items.map((r) => (
        <li key={r.href}>
          <a className={styles.card} href={r.href}>
            <span className={styles.cover} aria-hidden="true">
              <Cover href={r.href} />
            </span>
            <span className={styles.cardText}>
              <span className={styles.cardTitle}>{r.title}</span>
              <span className={styles.cardSub}>{r.sub}</span>
              <span className={styles.cardType}>
                {r.type}
                <svg {...iconProps} width={16} height={16}><path d="M9 18l6-6-6-6" /></svg>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
