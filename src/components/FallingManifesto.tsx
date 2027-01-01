'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Matter from 'matter-js';
import { portfolio } from '@/content/portfolio';
import styles from './FallingManifesto.module.css';

gsap.registerPlugin(ScrollTrigger);

interface GlyphEntity {
  char: string;
  color: string;
  homeX: number;
  homeY: number;
  width: number;
  height: number;
  body: Matter.Body;
}

export function FallingManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<'aligned' | 'fallen'>('aligned');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const isReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    setReducedMotion(isReduced);
    if (isReduced) return;

    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let engine: Matter.Engine | null = null;
    let glyphs: GlyphEntity[] = [];
    let isDropped = false;
    let physicsActive = false;
    let releaseTimers: number[] = [];
    let returnTweens: gsap.core.Tween[] = [];
    let rafId = 0;
    let fontSize = 96;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cancelled = false;

    const clearPending = () => {
      releaseTimers.forEach((id) => window.clearTimeout(id));
      releaseTimers = [];
      returnTweens.forEach((tw) => tw.kill());
      returnTweens = [];
    };

    const getPalette = () => {
      const computed = getComputedStyle(document.documentElement);
      return {
        primary: computed.getPropertyValue('--text').trim() || '#EDF1F7',
        muted: computed.getPropertyValue('--text-subtle').trim() || '#7E8A9C',
      };
    };

    const buildWorld = () => {
      clearPending();
      if (engine) {
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }

      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 420);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const palette = getPalette();
      const lines = portfolio.manifestoLines;

      // Pick a condensed display font size that fits the widest line cleanly
      const longestLine = lines.reduce(
        (max, l) => (l.text.length > max.length ? l.text : max),
        ''
      );
      const maxWidth = width * 0.86;
      const maxBlockHeight = height * 0.62;

      fontSize = Math.min(Math.max(width * 0.115, 42), 146);
      ctx.font = `700 ${fontSize}px "Sofia Sans Condensed", "Arial Narrow", sans-serif`;
      const measuredLongest = ctx.measureText(longestLine).width;
      if (measuredLongest > maxWidth) {
        fontSize = fontSize * (maxWidth / measuredLongest);
      }
      if (fontSize * 0.94 * lines.length > maxBlockHeight) {
        fontSize = maxBlockHeight / (lines.length * 0.94);
      }

      ctx.font = `700 ${fontSize}px "Sofia Sans Condensed", "Arial Narrow", sans-serif`;

      engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.65, scale: 0.001 },
      });

      const wallThickness = 80;
      const floorY = height - Math.max(24, height * 0.05);
      const walls = [
        Matter.Bodies.rectangle(
          width / 2,
          floorY + wallThickness / 2,
          width + 200,
          wallThickness,
          { isStatic: true, restitution: 0.3, friction: 0.55 }
        ),
        Matter.Bodies.rectangle(
          -wallThickness / 2,
          height / 2,
          wallThickness,
          height * 2,
          { isStatic: true }
        ),
        Matter.Bodies.rectangle(
          width + wallThickness / 2,
          height / 2,
          wallThickness,
          height * 2,
          { isStatic: true }
        ),
      ];
      Matter.Composite.add(engine.world, walls);

      const lineHeight = fontSize * 0.94;
      const totalHeight = lineHeight * lines.length;
      const startY = (height - totalHeight) / 2 + lineHeight * 0.52;
      const bodyHeight = fontSize * 0.72;

      glyphs = [];

      lines.forEach((line, lineIdx) => {
        const chars = Array.from(line.text);
        const charWidths = chars.map((ch) =>
          Math.max(ctx.measureText(ch).width, fontSize * 0.18)
        );
        const lineWidth = charWidths.reduce((sum, w) => sum + w, 0);
        let cursorX = (width - lineWidth) / 2;
        const homeY = startY + lineIdx * lineHeight;
        const color =
          line.emphasis === 'primary' ? palette.primary : palette.muted;

        chars.forEach((ch, charIdx) => {
          const w = charWidths[charIdx];
          const homeX = cursorX + w / 2;
          cursorX += w;

          if (ch.trim() === '') return;

          const body = Matter.Bodies.rectangle(
            homeX,
            homeY,
            Math.max(w * 0.86, 12),
            bodyHeight,
            {
              isStatic: true,
              restitution: 0.34,
              friction: 0.45,
              frictionAir: 0.012,
              chamfer: { radius: 4 },
            }
          );

          Matter.Composite.add(engine!.world, body);
          glyphs.push({
            char: ch,
            color,
            homeX,
            homeY,
            width: w,
            height: bodyHeight,
            body,
          });
        });
      });

      isDropped = false;
      physicsActive = false;
      setPhase('aligned');
    };

    const triggerDrop = () => {
      if (isDropped) return;
      clearPending();
      isDropped = true;
      physicsActive = true;
      setPhase('fallen');

      // Stagger release organically so characters peel away like Reference 2
      glyphs.forEach((g, idx) => {
        const delay = ((idx * 37) % 13) * 20;
        const timerId = window.setTimeout(() => {
          if (!isDropped) return;
          Matter.Body.setStatic(g.body, false);
          const spin = ((idx % 5) - 2) * 0.032;
          const nudgeX = ((idx % 7) - 3) * 0.45;
          Matter.Body.setAngularVelocity(g.body, spin);
          Matter.Body.setVelocity(g.body, { x: nudgeX, y: 1.2 });
        }, delay);
        releaseTimers.push(timerId);
      });
    };

    const triggerRestore = () => {
      if (!isDropped) return;
      clearPending();
      isDropped = false;
      physicsActive = false;
      setPhase('aligned');

      glyphs.forEach((g) => {
        Matter.Body.setStatic(g.body, true);
        Matter.Body.setVelocity(g.body, { x: 0, y: 0 });
        Matter.Body.setAngularVelocity(g.body, 0);

        const proxy = {
          x: g.body.position.x,
          y: g.body.position.y,
          angle: g.body.angle,
        };

        const tw = gsap.to(proxy, {
          x: g.homeX,
          y: g.homeY,
          angle: 0,
          duration: 0.82,
          ease: 'power3.out',
          onUpdate: () => {
            Matter.Body.setPosition(g.body, { x: proxy.x, y: proxy.y });
            Matter.Body.setAngle(g.body, proxy.angle);
          },
        });
        returnTweens.push(tw);
      });
    };

    const renderFrame = () => {
      if (cancelled) return;
      if (engine && physicsActive) {
        Matter.Engine.update(engine, 1000 / 60);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.font = `700 ${fontSize}px "Sofia Sans Condensed", "Arial Narrow", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < glyphs.length; i += 1) {
        const g = glyphs[i];
        ctx.save();
        ctx.translate(g.body.position.x, g.body.position.y);
        ctx.rotate(g.body.angle);
        ctx.fillStyle = g.color;
        ctx.fillText(g.char, 0, 0);
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    let trigger: ScrollTrigger | null = null;
    let resizeTimeout = 0;

    const handleResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        if (!cancelled) buildWorld();
      }, 180);
    };

    const init = async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      if (cancelled) return;
      buildWorld();

      trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (self.progress > 0.28) {
            triggerDrop();
          } else {
            triggerRestore();
          }
        },
      });

      rafId = window.requestAnimationFrame(renderFrame);
      window.addEventListener('resize', handleResize);
    };

    init();

    return () => {
      cancelled = true;
      clearPending();
      window.clearTimeout(resizeTimeout);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      trigger?.kill();
      if (engine) {
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
    };
  }, []);

  const fullText = portfolio.manifestoLines.map((l) => l.text).join(' ');

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Uyo thesis statement"
    >
      <div className={styles.sticky}>
        <div className={`container ${styles.topBar}`}>
          <span className={styles.metaLabel}>Uyo thesis</span>
          <span className={styles.metaState}>
            {reducedMotion
              ? 'Static view'
              : phase === 'fallen'
                ? 'Scroll up to restore'
                : 'Scroll to release'}
          </span>
        </div>

        <p className="sr-only">{fullText}</p>

        {reducedMotion ? (
          <div className={`container ${styles.staticLines}`} aria-hidden="true">
            {portfolio.manifestoLines.map((line) => (
              <span
                key={line.text}
                className={
                  line.emphasis === 'primary'
                    ? styles.staticPrimary
                    : styles.staticMuted
                }
              >
                {line.text}
              </span>
            ))}
          </div>
        ) : (
          <canvas
            ref={canvasRef}
            className={styles.canvas}
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
