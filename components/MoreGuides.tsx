import Cards from '../app/links/resources/Cards';
import { resources, type Resource } from '../app/links/resources/resources';
import styles from './MoreGuides.module.css';

/** End of a guide: a few guides to read next and a button to all of them. Light pages only. */
export default function MoreGuides({ hrefs }: { hrefs: string[] }) {
  const items = hrefs
    .map((href) => resources.find((r) => r.href === href))
    .filter((r): r is Resource => !!r);

  return (
    <section className={styles.more}>
      <h2>More free guides</h2>
      <Cards items={items} layout="trio" />
      <a className={styles.all} href="/links/resources">See all guides</a>
    </section>
  );
}
