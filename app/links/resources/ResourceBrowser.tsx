'use client';

import { useState } from 'react';
import { LinkCard, iconProps } from '../LinkCard';
import links from '../links.module.css';
import Cover from './Cover';
import { NEW_COUNT, popularHrefs, resources, type Resource } from './resources';
import styles from './resources.module.css';

const newest = resources.slice(0, NEW_COUNT);
const popular = popularHrefs
  .map((href) => resources.find((r) => r.href === href))
  .filter((r): r is Resource => !!r && !newest.includes(r));
const rest = resources.filter((r) => !newest.includes(r) && !popular.includes(r));

const normalize = (text: string) => text.toLowerCase().replace(/[’']/g, '');

/** Every typed word must start a word in the title, subtitle or keywords; title matches go first. */
function search(query: string): Resource[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const matches = (text: string) => {
    const haystack = ` ${normalize(text).replace(/[^\p{L}\p{N}.]+/gu, ' ')}`;
    return words.every((word) => haystack.includes(` ${word}`));
  };
  const found = resources.filter((r) => matches(`${r.title} ${r.sub} ${r.type} ${r.keywords}`));
  return [...found.filter((r) => matches(r.title)), ...found.filter((r) => !matches(r.title))];
}

function Cards({ items, wide }: { items: Resource[]; wide?: boolean }) {
  return (
    <ul className={wide ? `${styles.cards} ${styles.wide}` : styles.cards}>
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

function Rows({ items }: { items: Resource[] }) {
  return (
    <ul className={`${links.list} ${styles.rows}`}>
      {items.map(({ title, sub, href }) => <LinkCard key={href} title={title} sub={sub} href={href} />)}
    </ul>
  );
}

export default function ResourceBrowser() {
  const [query, setQuery] = useState('');
  const searching = query.trim() !== '';
  const results = searching ? search(query) : [];

  return (
    <>
      <form
        className={styles.search}
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          // Closes the phone keyboard so the results are visible.
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <svg {...iconProps} width={20} height={20}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides and prompts"
          aria-label="Search resources"
          autoComplete="off"
          enterKeyHint="search"
        />
      </form>

      <p className={styles.srOnly} role="status">
        {searching ? `${results.length} found` : ''}
      </p>

      {searching ? (
        results.length > 0 ? (
          <Rows items={results} />
        ) : (
          <p className={styles.empty}>
            Nothing found for “{query.trim()}”.{' '}
            <button type="button" onClick={() => setQuery('')}>Show all resources</button>
          </p>
        )
      ) : (
        <>
          <section className={styles.section}>
            <h2>New</h2>
            <Cards items={newest} wide />
          </section>
          <section className={styles.section}>
            <h2>Popular</h2>
            <Cards items={popular} />
          </section>
          <section className={styles.section}>
            <h2>More</h2>
            <Rows items={rest} />
          </section>
        </>
      )}
    </>
  );
}
