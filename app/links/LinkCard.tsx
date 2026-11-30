import type { ReactNode } from 'react';
import styles from './links.module.css';

export type LinkItem = {
  title: string;
  sub?: string;
  href: string;
  external?: boolean;
} & (
  | { icon: ReactNode; tone: 'newsletter' | 'blue' | 'guide' }
  | { icon?: never; tone?: never }
);

export const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export function LinkCard({ title, sub, href, external, tone, icon }: LinkItem) {
  return (
    <li>
      <a
        className={tone ? styles.link : `${styles.link} ${styles.resource}`}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {tone && <span className={`${styles.icon} ${styles[tone]}`}>{icon}</span>}
        <span className={styles.text}>
          <span className={styles.title}>{title}</span>
          {sub && <span className={styles.sub}>{sub}</span>}
        </span>
        <svg className={styles.arrow} {...iconProps} width={18} height={18}>
          <path d={external ? 'M7 17 17 7M8 7h9v9' : 'M9 18l6-6-6-6'} />
        </svg>
      </a>
    </li>
  );
}
