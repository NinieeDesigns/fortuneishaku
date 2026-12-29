'use client';

import { useEffect, useState } from 'react';
import styles from './ReadingEnhancements.module.css';

export function ReadingEnhancements({ essayTitle }: { essayTitle: string }) {
  const [progress, setProgress] = useState(0);
  const [focusLens, setFocusLens] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(1);
        return;
      }
      const ratio = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const article = document.getElementById('essay-body');
    if (!article) return;
    article.setAttribute('data-focus-lens', focusLens ? 'on' : 'off');
  }, [focusLens]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className={styles.progressTrack} aria-hidden="true">
        <div
          className={styles.progressFill}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className={styles.toolbar} aria-label={`Reading controls for ${essayTitle}`}>
        <button
          type="button"
          className={`${styles.controlBtn} ${focusLens ? styles.controlActive : ''}`}
          aria-pressed={focusLens}
          onClick={() => setFocusLens((prev) => !prev)}
        >
          {focusLens ? 'Focus lens: On' : 'Focus lens: Off'}
        </button>

        <button
          type="button"
          className={`${styles.controlBtn} ${styles.copyBtn}`}
          onClick={handleCopyLink}
        >
          {copied ? 'Link copied' : 'Copy link'}
        </button>
      </div>
    </>
  );
}
