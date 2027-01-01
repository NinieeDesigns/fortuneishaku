'use client';

import { useSmoothScroll } from './SmoothScroll';
import styles from './SlotRollLink.module.css';

interface SlotRollLinkProps {
  href: string;
  label: string;
  className?: string;
  external?: boolean;
  onClick?: () => void;
}

export function SlotRollLink({
  href,
  label,
  className = '',
  external = false,
  onClick,
}: SlotRollLinkProps) {
  const { scrollTo } = useSmoothScroll();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith('#')) {
      event.preventDefault();
      scrollTo(href);
    }
    onClick?.();
  };

  return (
    <a
      href={href}
      className={`${styles.link} ${className}`}
      onClick={handleClick}
      rel={external ? 'noopener noreferrer' : undefined}
      target={external ? '_blank' : undefined}
      aria-label={label}
    >
      <span className={styles.track} aria-hidden="true">
        {Array.from(label).map((char, idx) => (
          <span
            key={idx}
            className={styles.char}
            style={{ '--char-i': idx } as React.CSSProperties}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </a>
  );
}
