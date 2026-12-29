import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BlurHighlight } from '@/components/BlurHighlight';
import { EssayTracker } from '@/components/EssayTracker';
import { ReadingEnhancements } from '@/components/ReadingEnhancements';
import { essays, getAdjacentEssays, getEssayBySlug } from '@/content/essays';
import styles from './page.module.css';

interface EssayPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) {
    return { title: 'Essay not found' };
  }
  return {
    title: essay.title,
    description: essay.summary,
    openGraph: {
      type: 'article',
      title: essay.title,
      description: essay.summary,
      publishedTime: essay.date,
    },
  };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;
  const essay = getEssayBySlug(slug);
  if (!essay) notFound();

  const { previous, next } = getAdjacentEssays(essay.slug);

  return (
    <article className={`container ${styles.article}`}>
      <EssayTracker slug={essay.slug} />

      <div className={styles.backRow}>
        <Link href="/writing" className="btn-quiet" data-cursor="Back">
          Back to Writing
        </Link>
      </div>

      <header className={styles.header}>
        <h1>{essay.title}</h1>
        <p className={styles.summary}>{essay.summary}</p>
        <div className={styles.metaRow}>
          <dl className={styles.meta}>
            <div>
              <dt className={styles.metaKey}>Published</dt>
              <dd className={`${styles.metaVal} tabular`}>
                <time dateTime={essay.date}>{essay.displayDate}</time>
              </dd>
            </div>
            <div>
              <dt className={styles.metaKey}>Topic</dt>
              <dd className={styles.metaVal}>{essay.topic}</dd>
            </div>
            <div>
              <dt className={styles.metaKey}>Length</dt>
              <dd className={`${styles.metaVal} tabular`}>
                {essay.readingTime}
              </dd>
            </div>
          </dl>
          <ReadingEnhancements essayTitle={essay.title} />
        </div>
      </header>

      <div id="essay-body" className={styles.body} data-focus-lens="off">
        {essay.blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <h2 key={index} className={styles.subheading}>
                {block.text}
              </h2>
            );
          }

          if (block.type === 'quote') {
            return (
              <blockquote key={index} className={styles.quote}>
                <p>“{block.text}”</p>
                {block.attribution ? (
                  <footer className={styles.quoteAttr}>{block.attribution}</footer>
                ) : null}
              </blockquote>
            );
          }

          if (block.type === 'highlight') {
            return (
              <div key={index} className={styles.highlightWrap}>
                <BlurHighlight
                  segments={block.segments}
                  variant="underline"
                  size="prose"
                  defaultId={block.defaultId}
                  showMarginalia
                />
              </div>
            );
          }

          return (
            <p key={index} className={styles.paragraph}>
              {block.text}
            </p>
          );
        })}
      </div>

      <nav className={styles.adjacent} aria-label="More essays">
        {previous ? (
          <Link
            href={`/writing/${previous.slug}`}
            className={styles.adjLink}
            data-cursor="Read"
          >
            <span className={styles.adjLabel}>Previous</span>
            <span className={styles.adjTitle}>{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/writing/${next.slug}`}
            className={`${styles.adjLink} ${styles.adjNext}`}
            data-cursor="Read"
          >
            <span className={styles.adjLabel}>Next</span>
            <span className={styles.adjTitle}>{next.title}</span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
