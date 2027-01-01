'use client';

import { useEffect, useRef, useState } from 'react';
import { portfolio } from '@/content/portfolio';
import { useSmoothScroll } from './SmoothScroll';
import { SlotRollLink } from './SlotRollLink';
import styles from './FixedChrome.module.css';

export function FixedChrome() {
  const { scrollTo } = useSmoothScroll();
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.65);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <a
            href="#top"
            className={styles.brand}
            onClick={(event) => {
              event.preventDefault();
              scrollTo(0);
              setMenuOpen(false);
            }}
          >
            {portfolio.name}
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            {portfolio.nav.map((item) => (
              <SlotRollLink
                key={item.href}
                href={item.href}
                label={item.label}
                className={styles.navItem}
              />
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          className={styles.mobileDrawer}
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileList}>
            {portfolio.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.mobileLink}
                  onClick={(event) => {
                    event.preventDefault();
                    setMenuOpen(false);
                    scrollTo(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div
        className={`${styles.edgeLeft} ${pastHero ? styles.edgeVisible : ''}`}
        aria-hidden="true"
      >
        FI
      </div>
      <div
        className={`${styles.edgeRight} ${pastHero ? styles.edgeVisible : ''}`}
        aria-hidden="true"
      >
        (UYO)
      </div>
    </>
  );
}
