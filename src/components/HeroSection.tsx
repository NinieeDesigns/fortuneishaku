'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { portfolio } from '@/content/portfolio';
import { SlotRollLink } from './SlotRollLink';
import { UyoClock } from './UyoClock';
import styles from './HeroSection.module.css';

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        yPercent: 110,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
      });

      gsap.from('[data-hero-char]', {
        yPercent: 115,
        duration: 0.95,
        ease: 'power4.out',
        stagger: 0.028,
        delay: 0.12,
        clearProps: 'transform',
      });

      gsap.from('[data-hero-bar]', {
        y: 12,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        delay: 0.45,
        clearProps: 'transform,opacity',
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.inner}`}>
        <div className={styles.centerBlock}>
          <p className={styles.role}>
            <span className="lineMask">
              <span data-hero-reveal="" className={styles.inlineBlock}>
                {portfolio.tagline}
              </span>
            </span>
          </p>
          <p className={styles.statement}>
            <span className="lineMask">
              <span data-hero-reveal="" className={styles.inlineBlock}>
                {portfolio.heroStatement}
              </span>
            </span>
          </p>
        </div>

        <div className={styles.wordmarkRow}>
          <h1 className={styles.wordmark} aria-label={portfolio.name}>
            <span className={`lineMask ${styles.wordGroup}`} aria-hidden="true">
              {Array.from(portfolio.firstName).map((ch, idx) => (
                <span key={`f-${idx}`} data-hero-char="" className={styles.char}>
                  {ch}
                </span>
              ))}
            </span>
            <span
              className={`lineMask ${styles.wordGroup} ${styles.surname}`}
              aria-hidden="true"
            >
              {Array.from(portfolio.lastName).map((ch, idx) => (
                <span key={`l-${idx}`} data-hero-char="" className={styles.char}>
                  {ch}
                </span>
              ))}
            </span>
          </h1>
          <span className={styles.mark} aria-hidden="true">
            (FI)
          </span>
        </div>

        <div className={styles.bottomBar} data-hero-bar="">
          <div className={styles.colLeft}>
            <span className={styles.loc}>{portfolio.shortLocation}</span>
            <UyoClock />
          </div>

          <div className={styles.colCenter}>
            {portfolio.socials.map((social) => (
              <SlotRollLink
                key={social.label}
                href={social.href}
                label={social.label}
                external
                className={styles.barLink}
              />
            ))}
          </div>

          <div className={styles.colRight}>
            {portfolio.nav.map((item) => (
              <SlotRollLink
                key={item.href}
                href={item.href}
                label={item.label}
                className={styles.barLink}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
