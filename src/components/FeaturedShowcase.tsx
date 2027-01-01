'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolio } from '@/content/portfolio';
import { PlateArt } from './PlateArt';
import styles from './FeaturedShowcase.module.css';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 860px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.7,
        },
      });

      tl.fromTo(
        '[data-showcase-frame]',
        { scale: 0.78, borderRadius: '12px' },
        { scale: 1, borderRadius: '0px', ease: 'none' },
        0
      )
        .fromTo(
          '[data-plane="bg"]',
          { yPercent: -6 },
          { yPercent: 6, ease: 'none' },
          0
        )
        .fromTo(
          '[data-plane="mid"]',
          { yPercent: 8 },
          { yPercent: -8, ease: 'none' },
          0
        )
        .fromTo(
          '[data-plane="front"]',
          { y: 16, opacity: 0.7 },
          { y: 0, opacity: 1, ease: 'none' },
          0.15
        );
    });

    return () => mm.revert();
  }, []);

  const venture = portfolio.featuredVenture;

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="featured-venture-heading"
    >
      <div className={styles.frame} data-showcase-frame="">
        {/* 2.5D stacked planes */}
        <div className={styles.planeBg} data-plane="bg" aria-hidden="true">
          <PlateArt artId="applift" active />
        </div>

        <div className={styles.planeMid} data-plane="mid">
          <div className={`container ${styles.midContent}`}>
            <h2 id="featured-venture-heading" className={styles.title}>
              {venture.name}
            </h2>
            <p className={styles.summary}>{venture.summary}</p>
          </div>
        </div>

        <div className={styles.planeFront} data-plane="front">
          <div className={`container ${styles.metaGrid}`}>
            <div className={styles.metaCol}>
              <span className={styles.metaKey}>Role</span>
              <span className={styles.metaVal}>{venture.role}</span>
            </div>
            <div className={styles.metaCol}>
              <span className={styles.metaKey}>Focus</span>
              <span className={styles.metaVal}>
                {venture.pillars.join(', ')}
              </span>
            </div>
            <div className={styles.metaCol}>
              <span className={styles.metaKey}>Clients</span>
              <span className={styles.metaVal}>{venture.clients}</span>
            </div>
            <div className={styles.metaCol}>
              <span className={styles.metaKey}>Status</span>
              <span className={styles.metaValAccent}>{venture.status}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
