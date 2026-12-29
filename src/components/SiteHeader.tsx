'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/content/site';
import { useExperience } from '@/lib/experience';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const pathname = usePathname();
  const { tone, toggleTone, soundOn, toggleSound, setIndexOpen, setJumpOpen } =
    useExperience();
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-current={pathname === '/' ? 'page' : undefined}
        >
          <span className={styles.brandMark} aria-hidden="true">
            ⌜
          </span>
          <span>{siteConfig.shortName}</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${active ? styles.navActive : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={() => setIndexOpen(true)}
            data-cursor="Map"
          >
            Index
          </button>

          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.hideMobile}`}
            aria-pressed={tone === 'light'}
            aria-label={`Switch color tone. Currently ${tone}`}
            onClick={toggleTone}
          >
            {tone === 'dark' ? 'Paper' : 'Ink'}
          </button>

          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.hideMobile} ${
              soundOn ? styles.ctrlActive : ''
            }`}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute interface sounds' : 'Enable interface sounds'}
            onClick={toggleSound}
          >
            {soundOn ? 'Sound on' : 'Sound'}
          </button>

          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.hideMobile}`}
            onClick={() => setJumpOpen(true)}
            data-cursor="Jump"
            aria-label="Open quick jump menu"
          >
            <span>Jump</span>
            <kbd className={styles.kbd}>/</kbd>
          </button>

          <button
            ref={toggleRef}
            type="button"
            className={`${styles.ctrlBtn} ${styles.mobileOnly}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          className={styles.mobileDrawer}
          aria-label="Mobile navigation"
        >
          <div className={`container ${styles.mobileInner}`}>
            <ul className={styles.mobileList}>
              {siteConfig.nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`${styles.mobileLink} ${
                        active ? styles.mobileActive : ''
                      }`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className={styles.mobileUtils}>
              <button
                type="button"
                className={styles.ctrlBtn}
                aria-pressed={tone === 'light'}
                onClick={toggleTone}
              >
                {tone === 'dark' ? 'Paper tone' : 'Ink tone'}
              </button>
              <button
                type="button"
                className={`${styles.ctrlBtn} ${soundOn ? styles.ctrlActive : ''}`}
                aria-pressed={soundOn}
                onClick={toggleSound}
              >
                {soundOn ? 'Sound on' : 'Sound off'}
              </button>
              <button
                type="button"
                className={styles.ctrlBtn}
                onClick={() => {
                  setMenuOpen(false);
                  setJumpOpen(true);
                }}
              >
                Jump
              </button>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
