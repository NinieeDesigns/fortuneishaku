'use client';

import { useEffect, useState } from 'react';
import { SiteHeader } from './SiteHeader';
import { CommandJump } from './CommandJump';
import { InkCursor } from './InkCursor';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [jumpOpen, setJumpOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setJumpOpen((prev) => !prev);
        return;
      }

      if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setJumpOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <SiteHeader onOpenJump={() => setJumpOpen(true)} />
      <main id="main-content">{children}</main>
      <CommandJump open={jumpOpen} onClose={() => setJumpOpen(false)} />
      <InkCursor />
    </>
  );
}
