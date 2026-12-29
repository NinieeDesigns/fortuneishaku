import Link from 'next/link';
import { BlurHighlightStatement } from '@/components/BlurHighlightStatement';
import { VentureLedger } from '@/components/VentureLedger';
import { essays, type HighlightSegment } from '@/content/essays';
import { profileContent } from '@/content/profile';
import styles from './page.module.css';

const heroSegments: HighlightSegment[] = [
  { type: 'text', content: 'I’m Fortune Yusuf Ishaku. I build businesses from ' },
  {
    type: 'highlight',
    id: 'uyo',
    content: 'Uyo',
    meta: '5.0377° N, 7.9128° E',
    note: 'A strategic choice, not an accident. Away from the Lagos hype cycle, demand from real institutions is clearer and trust compounds faster.',
    href: '/writing/building-from-uyo',
    linkLabel: 'Read the Uyo essay',
  },
  { type: 'text', content: ', lead ' },
  {
    type: 'highlight',
    id: 'applift',
    content: 'Applift Labs',
    meta: 'Operating',
    note: 'Technology consultancy and venture builder serving government parastatals, individuals, and big businesses with software services, research, and products.',
    href: '/projects#applift-labs',
    linkLabel: 'Inspect Applift Labs',
  },
  {
    type: 'text',
    content:
      ', finish Computer Engineering at UNIUYO in 2027, and write plainly about ',
  },
  {
    type: 'highlight',
    id: 'lens',
    content: 'faith, markets, and Nigeria',
    meta: 'Essays',
    note: 'Not a CV and not a client agency pitch. A window into how I think across systems, power, identity, conviction, and product building.',
    href: '/writing',
    linkLabel: 'Browse the writing',
  },
  { type: 'text', content: '.' },
];

export default function HomePage() {
  const recentEssays = essays.slice(0, 4);

  return (
    <div className={styles.page}>
      <section className={`container ${styles.hero}`} aria-label="Introduction">
        <BlurHighlightStatement
          segments={heroSegments}
          defaultId="uyo"
          variant="hero"
          ariaLabel="Interactive introduction to Fortune Yusuf Ishaku"
        />

        <div className={styles.actions}>
          <Link href="/writing" className="btn-primary" data-cursor="Read">
            Read the writing
          </Link>
          <Link href="/projects" className="btn-quiet" data-cursor="Inspect">
            See what I’m building now
          </Link>
        </div>
      </section>

      <section className={styles.bandSurface} aria-labelledby="writing-heading">
        <div className={`container ${styles.sectionInner}`}>
          <div className={styles.sectionHeader}>
            <h2 id="writing-heading">Writing</h2>
            <p className={styles.sectionLead}>
              Things I thought hard enough about to actually write down.
            </p>
          </div>

          <div className={styles.essayGrid}>
            {recentEssays.map((essay, idx) => (
              <article
                key={essay.slug}
                className={idx === 0 ? styles.essayLead : styles.essayItem}
              >
                <Link
                  href={`/writing/${essay.slug}`}
                  className={styles.essayLink}
                  data-cursor="Read"
                >
                  <div className={styles.essayMeta}>
                    <time dateTime={essay.date} className="tabular">
                      {essay.displayDate}
                    </time>
                    <span>{essay.topic}</span>
                  </div>
                  <h3 className={idx === 0 ? styles.essayTitleLead : styles.essayTitle}>
                    {essay.title}
                  </h3>
                  <p className={styles.essaySummary}>{essay.summary}</p>
                </Link>
              </article>
            ))}
          </div>

          <div className={styles.sectionFooter}>
            <Link href="/writing" className="btn-quiet" data-cursor="Open">
              View all essays and RSS feed
            </Link>
          </div>
        </div>
      </section>

      <section className={`container ${styles.sectionInner}`} aria-labelledby="building-heading">
        <div className={styles.sectionHeader}>
          <h2 id="building-heading">Currently building</h2>
          <p className={styles.sectionLead}>
            Active ventures only. Not polished case studies, just real current
            status.
          </p>
        </div>

        <VentureLedger mode="preview" />
      </section>

      <section className={styles.bandSurface} aria-labelledby="context-heading">
        <div className={`container ${styles.contextGrid}`}>
          <div className={styles.contextMain}>
            <h2 id="context-heading">From Uyo, deliberately</h2>
            <p className={styles.contextCopy}>
              Born in Akwa Ibom State to a mother from Akwa Ibom and a father
              from Gombe. I speak Ibibio, study Computer Engineering at the
              University of Uyo, and run Applift Labs full-time alongside it.
            </p>
            <div className={styles.contextLinks}>
              <Link href="/about" className="btn-quiet" data-cursor="Open">
                Read the full statement
              </Link>
              <Link href="/now" className="btn-quiet" data-cursor="Open">
                Check what I’m focused on now
              </Link>
            </div>
          </div>

          <dl className={styles.facts}>
            {profileContent.records.slice(0, 4).map((record) => (
              <div key={`${record.year}-${record.organization}`} className={styles.factRow}>
                <dt className={`${styles.factYear} tabular`}>{record.year}</dt>
                <dd className={styles.factBody}>
                  <span className={styles.factOrg}>{record.organization}</span>
                  <span className={styles.factRole}>{record.role}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
