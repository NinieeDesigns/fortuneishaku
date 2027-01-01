'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolio, type ProjectItem } from '@/content/portfolio';
import { PlateArt } from './PlateArt';
import styles from './ProjectsSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-odometer-digit]',
        { yPercent: 0 },
        {
          yPercent: -50,
          ease: 'none',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '[data-projects-head]',
            start: 'top 85%',
            end: 'bottom 30%',
            scrub: 0.5,
          },
        }
      );

      section.querySelectorAll('[data-card-media]').forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: media,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const renderCard = (project: ProjectItem) => {
    const isOpen = activeId === project.id;
    const sizeClass =
      project.layout === 'large'
        ? styles.cardLarge
        : project.layout === 'wide'
          ? styles.cardWide
          : styles.cardSmall;

    return (
      <article key={project.id} className={`${styles.card} ${sizeClass}`}>
        <div className={styles.cardTop}>
          <span className={`${styles.cardYear} tabular`}>{project.year}</span>
          <span className={styles.cardStatus}>{project.status}</span>
        </div>

        <button
          type="button"
          className={styles.mediaBtn}
          aria-expanded={isOpen}
          aria-controls={`project-detail-${project.id}`}
          onClick={() =>
            setActiveId((prev) => (prev === project.id ? null : project.id))
          }
        >
          <div className={styles.mediaInner} data-card-media="">
            <PlateArt artId={project.artId} active={isOpen} />
          </div>
          <span className={styles.hoverBadge}>
            {isOpen ? 'Close brief' : 'Inspect →'}
          </span>
        </button>

        <div className={styles.cardMeta}>
          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.cardCategory}>{project.category}</p>
        </div>

        <p className={styles.cardSummary}>{project.summary}</p>

        <div
          id={`project-detail-${project.id}`}
          className={`${styles.detail} ${isOpen ? styles.detailOpen : ''}`}
          aria-hidden={!isOpen}
        >
          <div className={styles.detailInner}>
            <p className={styles.detailRow}>
              <strong className={styles.detailKey}>Scope:</strong>{' '}
              {project.scope}
            </p>
            <p className={styles.detailRow}>
              <strong className={styles.detailKey}>Direction:</strong>{' '}
              {project.outcome}
            </p>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header} data-projects-head="">
          <div className={styles.titleBlock}>
            <h2 id="projects-heading" className={styles.heading}>
              Selected projects
            </h2>
            <p className={styles.lead}>
              Active ventures alongside clearly marked placeholder slots ready
              to swap with live case studies.
            </p>
          </div>

          <div className={`${styles.odometer} tabular`} aria-hidden="true">
            <span className={styles.digitMask}>
              <span data-odometer-digit="" className={styles.digitStrip}>
                <span>24</span>
                <span>24</span>
              </span>
            </span>
            <span className={styles.odoDash}>–</span>
            <span className={styles.digitMask}>
              <span data-odometer-digit="" className={styles.digitStrip}>
                <span>26</span>
                <span>27</span>
              </span>
            </span>
          </div>
        </header>

        <div className={styles.grid}>
          {portfolio.projects.map(renderCard)}
        </div>
      </div>
    </section>
  );
}
