import type { Course } from '../courses';
import type { ProductPage } from '../video-editing';
import s from './landing.module.css';
import p from './product.module.css';
import CourseTracking from './CourseTracking';
import FinderWindow from './FinderWindow';
import { Check, Marked, UkFlag } from './CourseLanding';

/** Step circles climb yellow → orange → purple, like the levels on the course landing. */
const STEP_COLORS = [
  ['#ffd94d', '#1a1816'],
  ['#fda04a', '#1a1816'],
  ['#f97316', '#fff'],
  ['#7c4dff', '#fff'],
];

/** Landing for a ready product (one price, instant purchase). Shares the light theme with CourseLanding. */
export default function ProductLanding({ course, l }: { course: Course; l: ProductPage }) {
  // Until the payment link exists, every buy button scrolls to the offer.
  const buy = l.offer.checkoutUrl || '#get';

  return (
    <div className={`${s.page} ${s.airy}`}>
      <CourseTracking course={course.slug} />
      <header className={s.bar}>
        {/* Back to the /links hub, labelled so it doesn't read as "back to this product" */}
        <a className={p.backLink} href="/links" data-cta="back_links">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Links
        </a>
        <span className={p.barSpacer} />
        <a className={s.barCta} href={buy} data-cta="header">
          {l.cta}
        </a>
      </header>

      <main className={s.main}>
        <section className={s.hero} data-section="hero">
          <p className={s.eyebrow}>{l.eyebrow}</p>
          <h1 className={s.h1}>
            <Marked text={l.headline} />
          </h1>
          <p className={s.sub}>
            <Marked text={l.sub} />
          </p>
          <div className={s.heroCtas}>
            <a className={s.cta} href={buy} data-cta="hero">
              {l.cta}
            </a>
            <a className={s.textLink} href="#inside" data-cta="hero_inside">
              See what’s inside ↓
            </a>
          </div>
          {l.meta && <p className={s.meta}>{l.meta}</p>}
        </section>

        {/* The download itself, as it looks on the buyer's Mac */}
        <section className={p.files} data-section="files">
          <div className={p.filesHead}>
            <h2 className={s.h2big}>{l.files.title}</h2>
            <p className={s.hint}>{l.files.sub}</p>
          </div>
          <FinderWindow />
        </section>

        <section className={s.pains} data-section="for_you">
          <h2 className={s.h2big}>{l.forYou.title}</h2>
          <div>
            <ul className={s.painList}>
              {l.forYou.items.map((it) => (
                <li key={it.lead}>
                  <b>{it.lead}</b> {it.rest}
                </li>
              ))}
            </ul>
            <p className={p.notFor}>{l.forYou.notFor}</p>
          </div>
        </section>

        <section data-section="proof">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>
              <Marked text={l.proof.title} />
            </h2>
          </div>
          <ul className={p.stats}>
            {l.proof.stats.map((st) => (
              <li key={st.value}>
                <b>{st.value}</b>
                <span>{st.label}</span>
              </li>
            ))}
          </ul>
          <figure className={p.figure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={p.timeline} src={l.proof.timeline.src} alt="Final Cut Pro timeline of the reel" loading="lazy" />
            <figcaption>{l.proof.timeline.caption}</figcaption>
          </figure>
          <figure className={p.figure}>
            <ul className={p.frames}>
              {l.proof.frames.map((src, i) => (
                <li key={src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`Frame ${i + 1} of the finished reel`} loading="lazy" />
                </li>
              ))}
            </ul>
            <figcaption>
              <a href={l.proof.reelUrl} target="_blank" rel="noopener noreferrer" data-cta="proof_reel">
                The finished reel on Instagram ↗
              </a>
            </figcaption>
          </figure>
        </section>

        <section data-section="steps">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>{l.steps.title}</h2>
          </div>
          <ol className={`${s.levels} ${p.steps}`}>
            {l.steps.items.map((st, i) => (
              <li key={st.title} className={s.level}>
                <span className={s.levelNum} style={{ background: STEP_COLORS[i % 4][0], color: STEP_COLORS[i % 4][1] }}>
                  {i + 1}
                </span>
                <div>
                  <h3 className={s.h3}>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="inside" className={p.inside} data-section="inside">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>{l.inside.title}</h2>
          </div>
          <ul className={p.pages}>
            {l.inside.pages.map((pg) => (
              <li key={pg.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pg.src} alt={pg.alt} loading="lazy" />
              </li>
            ))}
            <li className={p.more}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.inside.more.src} alt="" loading="lazy" />
              <span>+{l.inside.more.count} pages</span>
            </li>
          </ul>
          <div className={p.lists}>
            {[l.inside.guide, l.inside.kit].map((g) => (
              <div key={g.title}>
                <h3 className={s.h3}>{g.title}</h3>
                <ul className={p.plainList}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section data-section="editors">
          <div className={s.sectionHead}>
            <h2 className={s.h2big}>{l.editors.title}</h2>
          </div>
          <ul className={p.editors}>
            {l.editors.items.map((e) => (
              <li key={e.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={p.editorIcon} src={e.icon} alt="" />
                <div className={p.editorHead}>
                  <h3 className={s.h3}>{e.name}</h3>
                  <span className={p.pill}>{e.price}</span>
                </div>
                <p>{e.runsOn}</p>
                <p className={p.bestFor}>{e.bestFor}</p>
              </li>
            ))}
          </ul>
          <ul className={p.levels}>
            {l.editors.levels.map((lv) => (
              <li key={lv.name}>
                <b>{lv.name}</b>
                <span>{lv.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${s.card} ${s.author}`} data-section="author">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.authorPhoto} src={l.author.photo} alt="Arsenii" />
          <div className={s.authorBody}>
            <h2 className={s.h2big}>{l.author.hello}</h2>
            <p className={s.text}>
              <Marked text={l.author.text} />
            </p>
            <ul className={`${s.stats} ${p.stats2}`}>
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

        <section id="get" className={p.offerWrap} data-section="offer">
          <h2 className={s.h2big}>{l.offer.title}</h2>
          <article className={`${s.plan} ${p.offer}`}>
            <h3 className={s.h3}>{l.offer.name}</h3>
            <div className={s.price}>
              {l.offer.price} <span className={p.priceNote}>{l.offer.priceNote}</span>
            </div>
            <ul className={s.features}>
              {l.offer.features.map((ft) => (
                <li key={ft}>
                  <Check />
                  <span>{ft}</span>
                </li>
              ))}
            </ul>
            <a className={s.cta} href={l.offer.checkoutUrl || undefined} data-cta="offer" data-price={l.offer.price}>
              {l.cta}
            </a>
          </article>
          <p className={s.terms}>{l.offer.terms}</p>
        </section>

        <section className={`${s.faqWrap} ${p.faq}`} data-section="faq">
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

        <section className={s.close} data-section="close">
          <h2 className={s.closeTitle}>{l.close.title}</h2>
          <p>{l.close.text}</p>
          <a className={s.cta} href={buy} data-cta="close">
            {l.cta}
          </a>
        </section>
      </main>
    </div>
  );
}
