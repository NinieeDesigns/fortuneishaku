'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { essays } from '@/content/essays';
import { ventures } from '@/content/ventures';
import { siteConfig } from '@/content/site';
import styles from './CommandJump.module.css';

interface JumpItem {
  id: string;
  group: string;
  label: string;
  detail: string;
  href: string;
  external?: boolean;
}

interface CommandJumpProps {
  open: boolean;
  onClose: () => void;
}

export function CommandJump({ open, onClose }: CommandJumpProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<JumpItem[]>(() => {
    const pageItems: JumpItem[] = [
      {
        id: 'page-home',
        group: 'Pages',
        label: 'Home',
        detail: 'Introduction and live highlights',
        href: '/',
      },
      ...siteConfig.nav.map((item) => ({
        id: `page-${item.href}`,
        group: 'Pages',
        label: item.label,
        detail: item.description,
        href: item.href,
      })),
    ];

    const essayItems: JumpItem[] = essays.map((essay) => ({
      id: `essay-${essay.slug}`,
      group: 'Writing',
      label: essay.title,
      detail: `${essay.topic}, ${essay.displayDate}`,
      href: `/writing/${essay.slug}`,
    }));

    const ventureItems: JumpItem[] = ventures.map((venture) => ({
      id: `venture-${venture.slug}`,
      group: 'Projects',
      label: venture.name,
      detail: `${venture.status}, ${venture.summary}`,
      href: `/projects#${venture.slug}`,
    }));

    const feedItem: JumpItem = {
      id: 'feed-rss',
      group: 'Feed',
      label: 'RSS feed',
      detail: 'Subscribe to new essays in any reader',
      href: siteConfig.rssPath,
      external: true,
    };

    return [...pageItems, ...essayItems, ...ventureItems, feedItem];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigate = (item: JumpItem) => {
    onClose();
    if (item.external) {
      window.location.assign(item.href);
      return;
    }
    router.push(item.href);
  };

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        navigate(filtered[activeIndex]);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Quick jump navigation"
      >
        <div className={styles.inputRow}>
          <label htmlFor="jump-search" className="sr-only">
            Jump to a page, essay, or venture
          </label>
          <input
            ref={inputRef}
            id="jump-search"
            type="search"
            className={styles.input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a page, essay, or venture"
            autoComplete="off"
          />
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close quick jump"
          >
            Esc
          </button>
        </div>

        <ul className={styles.list} role="listbox" aria-label="Destinations">
          {filtered.length === 0 ? (
            <li className={styles.empty}>
              No matching page, essay, or venture for “{query}”.
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id} role="option" aria-selected={idx === activeIndex}>
                <button
                  type="button"
                  className={`${styles.item} ${
                    idx === activeIndex ? styles.itemActive : ''
                  }`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => navigate(item)}
                >
                  <div className={styles.itemMain}>
                    <span className={styles.itemLabel}>{item.label}</span>
                    <span className={styles.itemDetail}>{item.detail}</span>
                  </div>
                  <span className={styles.itemGroup}>{item.group}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
