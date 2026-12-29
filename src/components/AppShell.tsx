'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useExperience } from '@/lib/experience';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { CommandJump } from './CommandJump';
import { ArchiveIndex } from './ArchiveIndex';
import { InkCursor } from './InkCursor';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { jumpOpen, setJumpOpen, setIndexOpen } = useExperience();
  const isHome = pathname === '/';

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIndexOpen(false);
        setJumpOpen(!jumpOpen);
        return;
      }

      if (event.key === '/' && !isTyping && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setIndexOpen(false);
        setJumpOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpOpen, setIndexOpen, setJumpOpen]);

  return (
    <>
      <SiteHeader />
      <main id="main-content">{children}</main>
      {isHome ? null : <SiteFooter />}
      <ArchiveIndex />
      <CommandJump open={jumpOpen} onClose={() => setJumpOpen(false)} />
      <InkCursor />
    </>
  );
}
