import { useId } from "react";

/* ------------------------------------------------------------------ */
/*  Stirling Schools                                                   */
/* ------------------------------------------------------------------ */
const SHIELD =
  "M0,0 H671 V448 C671,540 610,650 580,680 C540,720 460,755 408,770 C375,783 350,800 334,815 C318,800 293,783 260,770 C208,755 128,720 90,680 C60,650 0,540 0,448 Z";

export function StirlingLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 2576 815"
      className={className}
      role="img"
      aria-label="Stirling Schools logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* shield */}
      <path d={SHIELD} fill="#6d6e71" />
      <path d={SHIELD} fill="#ffffff" transform="translate(10 10) scale(0.97 0.975)" />
      <path d={SHIELD} fill="#034425" transform="translate(36 36) scale(0.894 0.903)" />

      {/* grey book shadow */}
      <path d="M92,168 L119,153 V520 C190,532 250,550 295,598 C250,565 190,543 92,545 Z" fill="#6d6e71" />
      <path d="M581,168 L555,153 V520 C485,532 425,550 380,598 C425,565 485,543 581,545 Z" fill="#6d6e71" />

      {/* white book */}
      <path
        d="M135,127 C210,133 270,155 305,185 C270,170 215,163 169,168 V488 C215,503 270,525 300,548 C330,572 345,610 334,640 C290,560 215,508 135,505 Z"
        fill="#ffffff"
      />
      <path
        d="M538,127 V505 C455,508 385,565 340,640 C355,590 400,545 445,520 C470,505 490,495 504,488 V181 C420,220 360,285 332,340 C320,325 312,318 305,313 C360,215 450,150 538,127 Z"
        fill="#ffffff"
      />

      {/* learner figure */}
      <circle cx="289" cy="240" r="36" fill="#ffffff" />
      <path d="M178,265 C230,265 275,285 305,312 L288,350 C260,328 225,318 190,314 Z" fill="#ffffff" />
      <path
        d="M288,350 C260,410 235,490 300,525 C340,540 375,515 372,460 C368,410 350,370 332,340 L305,313 Z"
        fill="#ffffff"
      />
      <path
        d="M314,373 C350,410 365,440 352,480 C345,500 330,498 325,498 C315,498 305,490 302,485 C290,450 298,410 314,373 Z"
        fill="#034425"
      />

      {/* wordmark */}
      <text
        x="840"
        y="318"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="392"
        fill="#034425"
        textLength="1736"
        lengthAdjust="spacingAndGlyphs"
      >
        STIRLING
      </text>
      <text
        x="838"
        y="634"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="392"
        fill="#6d6e71"
        textLength="1727"
        lengthAdjust="spacingAndGlyphs"
      >
        SCHOOLS
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  United Science Colleges                                            */
/* ------------------------------------------------------------------ */
export function USCollegesLogo({
  className = "",
  rounded = true,
}: {
  className?: string;
  rounded?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const extrude = [1, 2, 3, 4, 5, 6];
  return (
    <svg
      viewBox="0 0 900 900"
      className={className}
      role="img"
      aria-label="United Science Colleges 1997 logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#223f9a" />
          <stop offset="1" stopColor="#1a3282" />
        </linearGradient>
        <filter id={`${id}sh`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#07123f" floodOpacity="0.55" />
        </filter>
        <filter id={`${id}glow`} x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="900" height="900" rx={rounded ? 70 : 0} fill={`url(#${id}bg)`} />
      <path d="M0,230 C200,260 300,420 420,560 C560,730 760,800 900,790 V900 H0 Z" fill="#ffffff" opacity="0.03" />

      {/* shield */}
      <g filter={`url(#${id}sh)`}>
        <path
          d="M283,122 L450,148 L614,122 V335 C614,415 545,478 450,512 C355,478 283,415 283,335 Z"
          fill="#ffffff"
          stroke="#4c3fbf"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <path
          d="M296,136 L450,160 L601,136 V335 C601,408 538,466 450,497 C362,466 296,408 296,335 Z"
          fill="none"
          stroke="#5b4fc7"
          strokeWidth="2.5"
          opacity="0.6"
        />
      </g>

      {/* US */}
      <text
        x="339"
        y="296"
        fontFamily="'Arial Black', 'Montserrat', Impact, sans-serif"
        fontWeight="900"
        fontSize="285"
        fill="#9aa6e0"
        textLength="225"
        lengthAdjust="spacingAndGlyphs"
      >
        US
      </text>
      <text
        x="335"
        y="290"
        fontFamily="'Arial Black', 'Montserrat', Impact, sans-serif"
        fontWeight="900"
        fontSize="285"
        fill="#2b3a9a"
        textLength="225"
        lengthAdjust="spacingAndGlyphs"
      >
        US
      </text>

      {/* book lines */}
      {[0, 8, 16].map((o) => (
        <g key={o} fill="none" stroke="#3a46a8" strokeWidth="2.2" strokeLinecap="round">
          <path d={`M310,${322 + o * 0.35} Q380,${306 + o * 0.55} 450,${322 + o * 0.35 + 0} Q520,${306 + o * 0.55} 590,${322 + o * 0.35}`} />
        </g>
      ))}

      <text
        x="322"
        y="378"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="700"
        fontSize="40"
        fill="#2b3a9a"
        textLength="256"
        lengthAdjust="spacingAndGlyphs"
      >
        COLLEGES
      </text>

      {/* atom */}
      <g transform="translate(440 428)" fill="none" stroke="#2b3a9a" strokeWidth="2.4">
        <ellipse rx="48" ry="17" />
        <ellipse rx="48" ry="17" transform="rotate(60)" />
        <ellipse rx="48" ry="17" transform="rotate(-60)" />
        <circle r="3" fill="#2b3a9a" stroke="none" />
      </g>
      <circle cx="461" cy="397" r="6.5" fill="#8cc63f" />
      <circle cx="404" cy="427" r="6.5" fill="#e4002b" />
      <circle cx="480" cy="456" r="6.5" fill="#3aa7e6" />

      {/* wordmark – extruded 3D look */}
      {extrude.map((e) => (
        <g key={e} fill="#0f1c63">
          <text
            x={172 + e * 0.7}
            y={608 + e}
            fontFamily="'Montserrat', 'Arial Black', Arial, sans-serif"
            fontWeight="800"
            fontSize="88"
            textLength="555"
            lengthAdjust="spacingAndGlyphs"
          >
            UNITED SCIENCE
          </text>
          <text
            x={176 + e * 0.7}
            y={672 + e}
            fontFamily="'Montserrat', 'Arial Black', Arial, sans-serif"
            fontWeight="700"
            fontSize="80"
            letterSpacing="14"
            textLength="548"
            lengthAdjust="spacing"
          >
            COLLEGES
          </text>
        </g>
      ))}
      <text
        x="172"
        y="608"
        fontFamily="'Montserrat', 'Arial Black', Arial, sans-serif"
        fontWeight="800"
        fontSize="88"
        fill="#ffffff"
        textLength="555"
        lengthAdjust="spacingAndGlyphs"
      >
        UNITED SCIENCE
      </text>
      <text
        x="176"
        y="672"
        fontFamily="'Montserrat', 'Arial Black', Arial, sans-serif"
        fontWeight="700"
        fontSize="80"
        fill="#ffffff"
        letterSpacing="14"
        textLength="548"
        lengthAdjust="spacing"
      >
        COLLEGES
      </text>

      {/* red bars + 1997 */}
      <rect x="172" y="714" width="188" height="17" fill="#e4002b" />
      <rect x="540" y="714" width="187" height="17" fill="#e4002b" />
      <ellipse cx="450" cy="742" rx="55" ry="7" fill="#3aa7e6" opacity="0.8" filter={`url(#${id}glow)`} />
      <text
        x="450"
        y="737"
        textAnchor="middle"
        fontFamily="'Montserrat', Arial, sans-serif"
        fontWeight="700"
        fontSize="46"
        fill="#ffffff"
      >
        1997
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  VeloFlow – project logo                                            */
/* ------------------------------------------------------------------ */
function hex(cx: number, cy: number, r: number) {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export function VeloMark({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="VeloFlow mark" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`${id}s`} cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#bdeeff" />
          <stop offset="0.75" stopColor="#4aa9ea" />
          <stop offset="1" stopColor="#1f6fc2" />
        </radialGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e6fd0" stopOpacity="0.0" />
          <stop offset="0.3" stopColor="#38a8f0" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#22d3ee" stopOpacity="0.85" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbff3b" />
          <stop offset="1" stopColor="#d9f200" />
        </linearGradient>
        <filter id={`${id}g`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* water ribbon */}
      <path d="M0,170 C40,120 80,175 120,140 C165,100 200,120 240,70 L240,100 C200,150 165,140 125,176 C85,208 40,160 0,200 Z" fill={`url(#${id}w)`} />

      {/* honeycomb – H2 side */}
      <polygon points={hex(48, 112, 26)} fill="none" stroke="#67e8f9" strokeWidth="1.6" opacity="0.7" />
      <polygon points={hex(48, 158, 26)} fill="rgba(255,255,255,0.12)" stroke="#1e3a8a" strokeWidth="3.4" />
      <polygon points={hex(93, 184, 26)} fill="none" stroke="#1e3a8a" strokeWidth="3.4" />
      <text x="48" y="165" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="19" fill="#1e3a8a">
        H<tspan fontSize="12" dy="5">2</tspan>
      </text>

      {/* honeycomb – O2 side */}
      <polygon points={hex(192, 112, 26)} fill="none" stroke="#67e8f9" strokeWidth="1.6" opacity="0.7" />
      <polygon points={hex(192, 158, 26)} fill="rgba(255,255,255,0.12)" stroke="#22d3ee" strokeWidth="3.4" />
      <polygon points={hex(147, 184, 26)} fill="none" stroke="#22d3ee" strokeWidth="3.4" />
      <text x="192" y="165" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="19" fill="#0e7490">
        O<tspan fontSize="12" dy="5">2</tspan>
      </text>

      {/* water sphere */}
      <circle cx="120" cy="108" r="64" fill={`url(#${id}s)`} />
      <ellipse cx="98" cy="72" rx="26" ry="14" fill="#ffffff" opacity="0.55" transform="rotate(-25 98 72)" />
      <circle cx="120" cy="108" r="64" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.5" />

      {/* splash droplets */}
      {[
        [58, 90, 3.2],
        [70, 66, 2.2],
        [184, 84, 3.4],
        [172, 58, 2.4],
        [196, 126, 2],
        [44, 128, 2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#bdeeff" stroke="#38a8f0" strokeWidth="0.8" />
      ))}

      {/* lightning bolt */}
      <g transform="translate(76 18) scale(0.9)" filter={`url(#${id}g)`}>
        <path d="M70,0 L20,80 H48 L36,140 L92,55 H62 L82,0 Z" fill={`url(#${id}b)`} stroke="#7a4dff" strokeWidth="6.5" strokeLinejoin="round" />
        <path d="M70,0 L20,80 H48 L36,140 L92,55 H62 L82,0 Z" fill="none" stroke="#fffde0" strokeOpacity="0.55" strokeWidth="1.5" strokeLinejoin="round" transform="translate(1 1)" />
      </g>
    </svg>
  );
}

export function VeloFlowLogo({
  className = "",
  tagline = true,
  theme = "dark",
}: {
  className?: string;
  tagline?: boolean;
  /** dark = for dark backgrounds (white "Velo"), light = for white backgrounds */
  theme?: "dark" | "light";
}) {
  const id = useId().replace(/:/g, "");
  const veloFill = theme === "dark" ? "#ffffff" : "#0b1020";
  return (
    <svg
      viewBox={tagline ? "0 0 780 250" : "0 0 780 200"}
      className={className}
      role="img"
      aria-label="VeloFlow logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="0.55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <svg x="0" y="0" width="240" height="240" viewBox="0 0 240 240">
        <MarkInner />
      </svg>
      <text
        x="262"
        y="140"
        fontFamily="'Space Grotesk', Inter, 'Segoe UI', Arial, sans-serif"
        fontWeight="700"
        fontSize="120"
        textLength="500"
        lengthAdjust="spacingAndGlyphs"
        fill={veloFill}
      >
        Velo<tspan fill={`url(#${id}t)`}>Flow</tspan>
      </text>
      {tagline && (
        <text
          x="266"
          y="196"
          fontFamily="'Space Grotesk', Inter, Arial, sans-serif"
          fontWeight="600"
          fontSize="27"
          letterSpacing="7"
          fill={theme === "dark" ? "#67e8f9" : "#0e7490"}
          textLength="494"
          lengthAdjust="spacing"
        >
          ZERO-CARBON HYDROGEN
        </text>
      )}
    </svg>
  );
}

/* inline version of mark to nest inside the wordmark svg without id clashes */
function MarkInner() {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={`${id}s`} cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#bdeeff" />
          <stop offset="0.75" stopColor="#4aa9ea" />
          <stop offset="1" stopColor="#1f6fc2" />
        </radialGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e6fd0" stopOpacity="0" />
          <stop offset="0.3" stopColor="#38a8f0" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#22d3ee" stopOpacity="0.85" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbff3b" />
          <stop offset="1" stopColor="#d9f200" />
        </linearGradient>
        <filter id={`${id}g`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M0,170 C40,120 80,175 120,140 C165,100 200,120 240,70 L240,100 C200,150 165,140 125,176 C85,208 40,160 0,200 Z" fill={`url(#${id}w)`} />
      <polygon points={hex(48, 112, 26)} fill="none" stroke="#67e8f9" strokeWidth="1.6" opacity="0.7" />
      <polygon points={hex(48, 158, 26)} fill="rgba(255,255,255,0.14)" stroke="#3b82f6" strokeWidth="3.4" />
      <polygon points={hex(93, 184, 26)} fill="none" stroke="#3b82f6" strokeWidth="3.4" />
      <text x="48" y="165" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="19" fill="#60a5fa">
        H<tspan fontSize="12" dy="5">2</tspan>
      </text>
      <polygon points={hex(192, 112, 26)} fill="none" stroke="#67e8f9" strokeWidth="1.6" opacity="0.7" />
      <polygon points={hex(192, 158, 26)} fill="rgba(255,255,255,0.14)" stroke="#22d3ee" strokeWidth="3.4" />
      <polygon points={hex(147, 184, 26)} fill="none" stroke="#22d3ee" strokeWidth="3.4" />
      <text x="192" y="165" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="19" fill="#22d3ee">
        O<tspan fontSize="12" dy="5">2</tspan>
      </text>
      <circle cx="120" cy="108" r="64" fill={`url(#${id}s)`} />
      <ellipse cx="98" cy="72" rx="26" ry="14" fill="#ffffff" opacity="0.55" transform="rotate(-25 98 72)" />
      <circle cx="120" cy="108" r="64" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.5" />
      {[
        [58, 90, 3.2],
        [70, 66, 2.2],
        [184, 84, 3.4],
        [172, 58, 2.4],
        [196, 126, 2],
        [44, 128, 2],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#bdeeff" stroke="#38a8f0" strokeWidth="0.8" />
      ))}
      <g transform="translate(76 18) scale(0.9)" filter={`url(#${id}g)`}>
        <path d="M70,0 L20,80 H48 L36,140 L92,55 H62 L82,0 Z" fill={`url(#${id}b)`} stroke="#7a4dff" strokeWidth="6.5" strokeLinejoin="round" />
      </g>
    </g>
  );
}
