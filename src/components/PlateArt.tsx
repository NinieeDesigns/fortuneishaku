import type { PlateArtId } from '@/content/portfolio';
import styles from './PlateArt.module.css';

interface PlateArtProps {
  artId: PlateArtId;
  active?: boolean;
  className?: string;
}

export function PlateArt({ artId, active = false, className = '' }: PlateArtProps) {
  const patternId = `dots-${artId}`;

  return (
    <div
      className={`${styles.frame} ${active ? styles.active : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        className={styles.svg}
        viewBox="0 0 320 420"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.2" className={styles.dot} />
          </pattern>
        </defs>

        <rect width="320" height="420" className={styles.canvas} />
        <rect width="320" height="420" fill={`url(#${patternId})`} opacity="0.55" />

        {artId === 'uyo' ? (
          <g>
            {/* Topographic coordinate rings anchored on Uyo */}
            <circle cx="160" cy="210" r="142" className={styles.strokeMuted} strokeWidth="1" />
            <circle cx="160" cy="210" r="106" className={styles.strokeBase} strokeWidth="1.2" />
            <circle cx="160" cy="210" r="70" className={styles.strokeMuted} strokeWidth="1" strokeDasharray="4 6" />
            <line x1="18" y1="210" x2="302" y2="210" className={styles.strokeMuted} strokeWidth="1" />
            <line x1="160" y1="36" x2="160" y2="384" className={styles.strokeMuted} strokeWidth="1" />
            <g className={styles.accentLayer}>
              <circle cx="160" cy="210" r="34" className={styles.strokeAccent} strokeWidth="2.5" />
              <circle cx="160" cy="210" r="6" className={styles.fillAccent} />
              <line x1="160" y1="150" x2="160" y2="176" className={styles.strokeAccent} strokeWidth="2" />
              <line x1="202" y1="168" x2="226" y2="144" className={styles.strokeAccent} strokeWidth="1.5" />
            </g>
          </g>
        ) : null}

        {artId === 'applift' ? (
          <g>
            {/* Architectural drafting grid & rising isometric planes */}
            <rect x="44" y="64" width="232" height="292" className={styles.strokeMuted} strokeWidth="1" />
            <line x1="44" y1="160" x2="276" y2="160" className={styles.strokeMuted} strokeWidth="1" />
            <line x1="44" y1="258" x2="276" y2="258" className={styles.strokeMuted} strokeWidth="1" />
            <line x1="160" y1="64" x2="160" y2="356" className={styles.strokeMuted} strokeWidth="1" />
            <polygon points="88,284 160,242 232,284 160,326" className={styles.fillSurface} />
            <polygon points="88,236 160,194 232,236 160,278" className={styles.strokeBase} strokeWidth="1.5" />
            <g className={styles.accentLayer}>
              <polygon points="88,188 160,146 232,188 160,230" className={styles.fillAccentSoft} />
              <polygon points="88,188 160,146 232,188 160,230" className={styles.strokeAccent} strokeWidth="2" />
              <line x1="160" y1="96" x2="160" y2="146" className={styles.strokeAccent} strokeWidth="2" />
              <circle cx="160" cy="96" r="5" className={styles.fillAccent} />
            </g>
          </g>
        ) : null}

        {artId === 'writing' ? (
          <g>
            {/* Extruded typographic editorial lines & bracket monoliths */}
            <rect x="52" y="76" width="216" height="268" className={styles.strokeBase} strokeWidth="1.5" />
            <line x1="80" y1="128" x2="240" y2="128" className={styles.strokeBase} strokeWidth="3" />
            <line x1="80" y1="164" x2="220" y2="164" className={styles.strokeMuted} strokeWidth="2" />
            <line x1="80" y1="194" x2="236" y2="194" className={styles.strokeMuted} strokeWidth="2" />
            <line x1="80" y1="224" x2="194" y2="224" className={styles.strokeMuted} strokeWidth="2" />
            <line x1="80" y1="254" x2="228" y2="254" className={styles.strokeMuted} strokeWidth="2" />
            <line x1="80" y1="284" x2="170" y2="284" className={styles.strokeMuted} strokeWidth="2" />
            <g className={styles.accentLayer}>
              <rect x="76" y="152" width="108" height="20" className={styles.fillAccentSoft} />
              <line x1="76" y1="172" x2="184" y2="172" className={styles.strokeAccent} strokeWidth="3" />
              <path d="M52 104V76H80" className={styles.strokeAccent} strokeWidth="3" />
              <path d="M268 316V344H240" className={styles.strokeAccent} strokeWidth="3" />
            </g>
          </g>
        ) : null}

        {artId === 'pouch' ? (
          <g>
            {/* Portable verified seal / interlocking identity cards */}
            <rect x="64" y="102" width="152" height="206" rx="10" className={styles.fillSurface} />
            <rect x="64" y="102" width="152" height="206" rx="10" className={styles.strokeMuted} strokeWidth="1.2" />
            <rect x="104" y="132" width="152" height="206" rx="10" className={styles.canvas} />
            <rect x="104" y="132" width="152" height="206" rx="10" className={styles.strokeBase} strokeWidth="1.8" />
            <line x1="130" y1="262" x2="230" y2="262" className={styles.strokeMuted} strokeWidth="2" />
            <line x1="130" y1="286" x2="196" y2="286" className={styles.strokeMuted} strokeWidth="2" />
            <g className={styles.accentLayer}>
              <circle cx="180" cy="200" r="32" className={styles.strokeAccent} strokeWidth="2.5" />
              <path d="M167 200L176 209L195 190" className={styles.strokeAccent} strokeWidth="3" strokeLinecap="square" />
            </g>
          </g>
        ) : null}

        {artId === 'power' ? (
          <g>
            {/* Steady load sine waves & power uptime bars */}
            <rect x="44" y="88" width="232" height="244" className={styles.strokeMuted} strokeWidth="1" />
            <path d="M44 210 Q 82 140, 120 210 T 196 210 T 276 210" className={styles.strokeMuted} strokeWidth="1.4" />
            <path d="M44 210 Q 82 164, 120 210 T 196 210 T 276 210" className={styles.strokeBase} strokeWidth="1.8" />
            <rect x="64" y="290" width="20" height="24" className={styles.fillSurface} />
            <rect x="98" y="274" width="20" height="40" className={styles.fillSurface} />
            <rect x="132" y="264" width="20" height="50" className={styles.fillSurface} />
            <rect x="166" y="260" width="20" height="54" className={styles.fillSurface} />
            <rect x="200" y="256" width="20" height="58" className={styles.fillSurface} />
            <rect x="234" y="252" width="20" height="62" className={styles.fillSurface} />
            <g className={styles.accentLayer}>
              <path d="M44 210 Q 82 110, 120 210 T 196 210 T 276 210" className={styles.strokeAccent} strokeWidth="2.8" />
              <line x1="44" y1="210" x2="276" y2="210" className={styles.strokeAccent} strokeWidth="1" strokeDasharray="3 5" />
            </g>
          </g>
        ) : null}

        {artId === 'modools' ? (
          <g>
            {/* Lab manual grid modules */}
            <rect x="52" y="72" width="96" height="124" rx="4" className={styles.fillSurface} />
            <rect x="52" y="72" width="96" height="124" rx="4" className={styles.strokeBase} strokeWidth="1.2" />
            <rect x="172" y="72" width="96" height="124" rx="4" className={styles.strokeMuted} strokeWidth="1.2" />
            <rect x="52" y="218" width="96" height="124" rx="4" className={styles.strokeMuted} strokeWidth="1.2" />
            <rect x="172" y="218" width="96" height="124" rx="4" className={styles.fillSurface} />
            <rect x="172" y="218" width="96" height="124" rx="4" className={styles.strokeBase} strokeWidth="1.2" />
            <g className={styles.accentLayer}>
              <rect x="172" y="72" width="96" height="124" rx="4" className={styles.fillAccentSoft} />
              <rect x="172" y="72" width="96" height="124" rx="4" className={styles.strokeAccent} strokeWidth="2" />
              <line x1="192" y1="112" x2="248" y2="112" className={styles.strokeAccent} strokeWidth="2.5" />
              <line x1="192" y1="136" x2="232" y2="136" className={styles.strokeAccent} strokeWidth="2" />
              <line x1="192" y1="160" x2="240" y2="160" className={styles.strokeAccent} strokeWidth="2" />
            </g>
          </g>
        ) : null}

        {artId === 'community' ? (
          <g>
            {/* Connected node constellation across Uyo programs */}
            <line x1="92" y1="128" x2="160" y2="196" className={styles.strokeMuted} strokeWidth="1.2" />
            <line x1="232" y1="118" x2="160" y2="196" className={styles.strokeMuted} strokeWidth="1.2" />
            <line x1="88" y1="288" x2="160" y2="196" className={styles.strokeMuted} strokeWidth="1.2" />
            <line x1="228" y1="296" x2="160" y2="196" className={styles.strokeMuted} strokeWidth="1.2" />
            <line x1="92" y1="128" x2="232" y2="118" className={styles.strokeMuted} strokeWidth="1" strokeDasharray="4 5" />
            <line x1="88" y1="288" x2="228" y2="296" className={styles.strokeMuted} strokeWidth="1" strokeDasharray="4 5" />
            <circle cx="92" cy="128" r="14" className={styles.fillSurface} />
            <circle cx="92" cy="128" r="14" className={styles.strokeBase} strokeWidth="1.4" />
            <circle cx="232" cy="118" r="18" className={styles.fillSurface} />
            <circle cx="232" cy="118" r="18" className={styles.strokeBase} strokeWidth="1.4" />
            <circle cx="88" cy="288" r="16" className={styles.fillSurface} />
            <circle cx="88" cy="288" r="16" className={styles.strokeBase} strokeWidth="1.4" />
            <circle cx="228" cy="296" r="14" className={styles.fillSurface} />
            <circle cx="228" cy="296" r="14" className={styles.strokeBase} strokeWidth="1.4" />
            <g className={styles.accentLayer}>
              <circle cx="160" cy="196" r="28" className={styles.fillAccentSoft} />
              <circle cx="160" cy="196" r="28" className={styles.strokeAccent} strokeWidth="2.5" />
              <circle cx="160" cy="196" r="6" className={styles.fillAccent} />
            </g>
          </g>
        ) : null}

        {artId === 'motion' ? (
          <g>
            {/* Quiet directional aperture for Motion Capital */}
            <rect x="68" y="108" width="184" height="204" className={styles.strokeMuted} strokeWidth="1" />
            <rect x="100" y="140" width="120" height="140" className={styles.strokeMuted} strokeWidth="1" />
            <g className={styles.accentLayer}>
              <rect x="132" y="172" width="56" height="76" className={styles.strokeAccent} strokeWidth="1.8" />
            </g>
          </g>
        ) : null}
      </svg>
    </div>
  );
}
