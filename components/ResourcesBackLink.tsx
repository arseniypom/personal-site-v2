import styles from './ResourcesBackLink.module.css';

export default function ResourcesBackLink() {
  return (
    <a className={styles.link} href="/links/resources">
      <span aria-hidden="true">←</span> All guides
    </a>
  );
}
