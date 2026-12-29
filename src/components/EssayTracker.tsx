'use client';

import { useEffect } from 'react';
import { useExperience } from '@/lib/experience';

export function EssayTracker({ slug }: { slug: string }) {
  const { markExplored } = useExperience();

  useEffect(() => {
    markExplored(`essay:${slug}`);
  }, [markExplored, slug]);

  return null;
}
