'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { playTick, playToggle } from '@/lib/sound';
import { essays } from '@/content/essays';
import { stagePlates } from '@/content/stage';

export type ToneMode = 'dark' | 'light';

interface ExperienceContextValue {
  tone: ToneMode;
  toggleTone: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  triggerTick: () => void;
  explored: string[];
  markExplored: (id: string) => void;
  totalTrackable: number;
  indexOpen: boolean;
  setIndexOpen: (open: boolean) => void;
  jumpOpen: boolean;
  setJumpOpen: (open: boolean) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const TONE_KEY = 'fi-tone';
const SOUND_KEY = 'fi-sound';
const EXPLORED_KEY = 'fi-explored';

export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [tone, setTone] = useState<ToneMode>('dark');
  const [soundOn, setSoundOn] = useState(false);
  const [explored, setExplored] = useState<string[]>([]);
  const [indexOpen, setIndexOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);

  const totalTrackable = stagePlates.length + essays.length;

  useEffect(() => {
    try {
      const savedTone = window.localStorage.getItem(TONE_KEY);
      if (savedTone === 'light' || savedTone === 'dark') {
        setTone(savedTone);
        document.documentElement.dataset.tone = savedTone;
      } else {
        document.documentElement.dataset.tone = 'dark';
      }

      const savedSound = window.localStorage.getItem(SOUND_KEY);
      if (savedSound === 'on') setSoundOn(true);

      const savedExplored = window.sessionStorage.getItem(EXPLORED_KEY);
      if (savedExplored) {
        const parsed = JSON.parse(savedExplored);
        if (Array.isArray(parsed)) setExplored(parsed);
      }
    } catch {
      document.documentElement.dataset.tone = 'dark';
    }
  }, []);

  const toggleTone = useCallback(() => {
    setTone((current) => {
      const next: ToneMode = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.tone = next;
      try {
        window.localStorage.setItem(TONE_KEY, next);
      } catch {}
      if (soundOn) playToggle(next === 'light');
      return next;
    });
  }, [soundOn]);

  const toggleSound = useCallback(() => {
    setSoundOn((current) => {
      const next = !current;
      try {
        window.localStorage.setItem(SOUND_KEY, next ? 'on' : 'off');
      } catch {}
      if (next) playToggle(true);
      return next;
    });
  }, []);

  const triggerTick = useCallback(() => {
    if (soundOn) playTick();
  }, [soundOn]);

  const markExplored = useCallback((id: string) => {
    setExplored((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.sessionStorage.setItem(EXPLORED_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      tone,
      toggleTone,
      soundOn,
      toggleSound,
      triggerTick,
      explored,
      markExplored,
      totalTrackable,
      indexOpen,
      setIndexOpen,
      jumpOpen,
      setJumpOpen,
    }),
    [
      tone,
      toggleTone,
      soundOn,
      toggleSound,
      triggerTick,
      explored,
      markExplored,
      totalTrackable,
      indexOpen,
      jumpOpen,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
