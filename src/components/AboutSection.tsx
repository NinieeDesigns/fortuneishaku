'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolio } from '@/content/portfolio';
import { PlateArt } from './PlateArt';
import styles from './AboutSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = section.querySelectorAll('[data-about-word]');
      gsap.fromTo(
        words,
        { opacity: 0.2, filter: 'blur(5px)' },
        {
          opacity: 1,
          filter: 'blur(0px)',
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-about-headline]',
            start: 'top 82%',
            end: 'bottom 42%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('[data-about-fade]', {
        y: 16,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '[data-about-grid]',
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.inner}`}>
        <h2 id="about-heading" className="sr-only">
          About Fortune Yusuf Ishaku
        </h2>

        <p className={styles.headline} data-about-headline="">
          {portfolio.aboutHeadlineParts.map((part, pIdx) =>
            part.text.split(/(\s+)/).map((token, tIdx) => {
              if (/^\s+$/.test(token)) {
                return <span key={`${pIdx}-${tIdx}`}>{token}</span>;
              }
              return (
                <span
                  key={`${pIdx}-${tIdx}`}
                  data-about-word=""
                  className={`${styles.word} ${part.italic ? styles.italic : ''}`}
                >
                  {token}
                </span>
              );
            })
          )}
        </p>

        <div className={styles.grid} data-about-grid="">
          <div className={styles.plateCol} data-about-fade="">
            <div className={styles.plateFrame}>
              <PlateArt artId="uyo" active />
            </div>
            <div className={styles.plateCaption}>
              <span>{portfolio.location}</span>
              <span className="tabular">{portfolio.coordinates}</span>
            </div>
          </div>

          <div className={styles.copyCol}>
            {portfolio.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className={styles.paragraph} data-about-fade="">
                {paragraph}
              </p>
            ))}
          </div>

          <div className={styles.indexCol} data-about-fade="">
            <p className={`${styles.monument} tabular`}>22</p>
            <p className={styles.indexSub}>University of Uyo</p>
            <p className={styles.indexSub}>Computer Engineering ’27</p>
          </div>
        </div>
      </div>
    </section>
  );
}
