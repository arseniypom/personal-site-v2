import type { Course } from '../courses';
import type { Landing } from '../claude-7-days';
import s from './landing.module.css';
import CourseTracking from './CourseTracking';

export function UkFlag() {
  return (
    <svg className={s.flag} viewBox="0 0 60 30" aria-hidden>
      <clipPath id="uk-t">
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-t)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/** Inline [[claude]] token: the Claude app icon, sized to the surrounding text. */
function WithIcons({ text }: { text: string }) {
  return (
    <>
      {text.split('[[claude]]').map((part, i) => {
        if (i === 0) return <span key={i}>{part}</span>;
        // Keep the icon and the word after it on one line.
        const [, word = '', rest = ''] = part.match(/^(\S*)([\s\S]*)$/) ?? [];
        return (
          <span key={i}>
            <span className={s.nowrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={s.inlineIcon} src="/video-editing/claude-icon.jpg" alt="" aria-hidden />
              {word}
            </span>
            {rest}
          </span>
        );
      })}
    </>
  );
}

/** Renders ==word== segments with the yellow marker (and [[claude]] icons). */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split('==').map((part, i) =>
        i % 2 ? (
          <mark key={i} className={s.mark}>
            <WithIcons text={part} />
          </mark>
        ) : (
          <WithIcons key={i} text={part} />
        ),
      )}
    </>
  );
}

/** Level circles go yellow → orange → purple, so the 7 days read as a climb. */
const LEVEL_COLORS = [
  ['#ffd94d', '#1a1816'],
  ['#ffc23d', '#1a1816'],
  ['#fda04a', '#1a1816'],
  ['#f97316', '#fff'],
  ['#c084fc', '#fff'],
  ['#a78bfa', '#fff'],
  ['#7c4dff', '#fff'],
];

export const Check = () => (
  <svg className={s.check} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export default function CourseLanding({ course, l }: { course: Course; l: Landing }) {
  return (
    <div className={s.page}>
      <CourseTracking course={course.slug} />
      <header className={s.bar}>
        <a className={s.back} href="/links" aria-label="Back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </a>
        <span className={s.barTitle}>{course.title}</span>
        <a className={s.barCta} href="#plans" data-cta="header">
          {l.cta}
        </a>
      </header>

      <main className={s.main}>
        {/* Hero: one line above, headline, one sentence, one button. */}
        <section className={s.hero} data-section="hero">
          {l.eyebrow && <p className={s.eyebrow}>{l.eyebrow}</p>}
          <h1 className={s.h1}>
            <Marked text={l.headline} />
          </h1>
          <p className={s.sub}>{l.sub}</p>
          <div className={s.heroCtas}>
            <a className={s.cta} href="#plans" data-cta="hero">
              {l.cta}
            </a>
            <a className={s.textLink} href="#levels" data-cta="hero_levels">
              See the 7 levels ↓
            </a>
          </div>
          <p className={s.meta}>{l.meta}</p>
        </section>

        {/* Pains: plain text on the page, no card */}
        <section className={s.pains} data-section="pains">
          <h2 className={s.h2big}>{l.painsTitle}</h2>
          <ul className={s.painList}>
            {l.pains.map((p) => (
              <li key={p.lead}>
                <b>{p.lead}</b> {p.rest}
              </li>
            ))}
          </ul>
        </section>

        {/* Levels: the program and the outcome in one list */}
        <section id="levels" className={s.levelsWrap} data-section="levels">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>{l.levelsTitle}</h2>
            <p className={s.hint}>
              <Marked text={l.levelsSub} />
            </p>
          </div>
          <ol className={s.levels}>
            {l.levels.map((lv, i) => (
              <li key={lv.title} className={s.level}>
                <span
                  className={s.levelNum}
                  style={{ background: LEVEL_COLORS[i % 7][0], color: LEVEL_COLORS[i % 7][1] }}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className={s.h3}>{lv.title}</h3>
                  <p>{lv.text}</p>
                </div>
              </li>
            ))}
            <li className={`${s.level} ${s.personal}`}>
              <span className={s.levelNum}>+</span>
              <div>
                <h3 className={s.h3}>{l.personal.title}</h3>
                <p>{l.personal.text}</p>
              </div>
            </li>
          </ol>
        </section>

        {/* Author */}
        <section className={`${s.card} ${s.author}`} data-section="author">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.authorPhoto} src={l.author.photo} alt="Arsenii" />
          <div className={s.authorBody}>
            <h2 className={s.h2big}>{l.author.hello}</h2>
            <p className={s.text}>
              <Marked text={l.author.text} />
            </p>
            <ul className={s.stats}>
              {l.author.stats.map((b) => (
                <li key={b.label}>
                  <b>
                    {b.flag && <UkFlag />}
                    {b.value}
                  </b>
                  <span>{b.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className={s.plansWrap} data-section="plans">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>{l.pricingTitle}</h2>
            {l.soldOut && <p className={s.soldOut}>{l.soldOut}</p>}
          </div>
          <div className={s.plans}>
            {l.tiers.map((t) => (
              <article key={t.id} className={`${s.plan} ${t.featured ? s.featured : ''}`}>
                <div className={s.planHead}>
                  <h3 className={s.h3}>{t.name}</h3>
                  {t.tag && <span className={s.tag}>{t.tag}</span>}
                </div>
                <div className={s.price}>{t.price}</div>
                <ul className={s.features}>
                  {t.features.map((f) => (
                    <li key={f}>
                      <Check />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                {t.bonus && (
                  <div className={s.bonus}>
                    <span className={s.bonusLabel}>{t.bonus.label}</span>
                    <b>{t.bonus.title}</b>
                    <p>{t.bonus.text}</p>
                  </div>
                )}
                <a className={s.cta} href={t.checkoutUrl} data-cta="plan" data-tier={t.id} data-price={t.price}>
                  Join for {t.price}
                </a>
              </article>
            ))}
          </div>
          <p className={s.terms}>{l.terms}</p>
        </section>

        {/* FAQ */}
        <section className={s.faqWrap} data-section="faq">
          <h2 className={s.h2big}>Questions</h2>
          <div className={s.faq}>
            {l.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Close */}
        <section className={s.close} data-section="close">
          <h2 className={s.closeTitle}>{l.close.title}</h2>
          <p>{l.close.text}</p>
          <a className={s.cta} href="#plans" data-cta="close">
            {l.cta}
          </a>
        </section>
      </main>
    </div>
  );
}
