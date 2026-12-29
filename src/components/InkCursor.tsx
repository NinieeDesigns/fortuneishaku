'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './InkCursor.module.css';

export function InkCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = tagged?.getAttribute('data-cursor') ?? '';
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => {
      setVisible(false);
      setLabel('');
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`${styles.cursor} ${visible ? styles.visible : ''} ${
        label ? styles.labeled : ''
      }`}
    >
      {label ? <span className={styles.text}>{label}</span> : null}
    </div>
  );
}
