'use client';

import { useEffect, useState } from 'react';
import { portfolio } from '@/content/portfolio';

export function UyoClock() {
  const [time, setTime] = useState<string>('WAT');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: portfolio.timeZone,
    });

    const update = () => {
      setTime(`${formatter.format(new Date())} WAT`);
    };

    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular">{time}</span>;
}
