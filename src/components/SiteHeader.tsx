'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/content/site';
import styles from './SiteHeader.module.css';

interface SiteHeaderProps {
  onOpenJump: () => void;
}

export function SiteHeader({ onOpenJump }: SiteHeaderProps) {
  const pathname = usePathname();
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

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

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
          <button
            type="button"
            className={styles.jumpButton}
            onClick={onOpenJump}
            data-cursor="Jump"
            aria-label="Open quick jump menu"
          >
            <span>Jump</span>
            <kbd className={styles.kbd}>/</kbd>
          </button>
        </nav>

        <div className={styles.mobileControls}>
          <button
            type="button"
            className={styles.mobileJump}
            onClick={onOpenJump}
            aria-label="Open quick jump menu"
          >
            Jump
          </button>
          <button
            ref={toggleRef}
            type="button"
            className={styles.menuToggle}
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
          aria-label="Mobile primary"
        >
          <div className="container">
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
                      <span>{item.label}</span>
                      <span className={styles.mobileDesc}>
                        {item.description}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
