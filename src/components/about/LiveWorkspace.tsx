import { useEffect, useRef, useState } from 'react';
import { CoffeeSteam } from './CoffeeSteam';

interface LiveWorkspaceProps {
  isDark: boolean;
  isActive: boolean;
  reducedMotion: boolean;
}

interface CodeLine {
  tokens: Array<{ text: string; kind: 'kw' | 'fn' | 'str' | 'type' | 'cm' | 'plain' }>;
}

const CODE_SNIPPET: CodeLine[] = [
  { tokens: [{ text: '// wearable-ai.ts', kind: 'cm' }] },
  {
    tokens: [
      { text: 'import', kind: 'kw' },
      { text: ' { ', kind: 'plain' },
      { text: 'predict', kind: 'fn' },
      { text: ' } ', kind: 'plain' },
      { text: 'from', kind: 'kw' },
      { text: " './ai'", kind: 'str' },
    ],
  },
  {
    tokens: [
      { text: 'type ', kind: 'kw' },
      { text: 'Vitals', kind: 'type' },
      { text: ' = { hr: number }', kind: 'plain' },
    ],
  },
  {
    tokens: [
      { text: 'export function ', kind: 'kw' },
      { text: 'monitor', kind: 'fn' },
      { text: '(v: ', kind: 'plain' },
      { text: 'Vitals', kind: 'type' },
      { text: ') {', kind: 'plain' },
    ],
  },
  {
    tokens: [
      { text: '  const ', kind: 'kw' },
      { text: 'score', kind: 'plain' },
      { text: ' = ', kind: 'plain' },
      { text: 'predict', kind: 'fn' },
      { text: '(v.hr)', kind: 'plain' },
    ],
  },
  {
    tokens: [
      { text: '  return ', kind: 'kw' },
      { text: "{ status: 'ok', score }", kind: 'str' },
    ],
  },
  { tokens: [{ text: '}', kind: 'plain' }] },
];

const SRC_W = 240;
const SRC_H = 166;

// Normalized vertices matching the laptop editor viewport in workspace-day/night (1024x1024)
const SCREEN_QUAD: ReadonlyArray<[number, number]> = [
  [0.503, 0.548],
  [0.742, 0.562],
  [0.718, 0.733],
  [0.483, 0.706],
];

function solveLinear8(A: number[][], b: number[]): number[] {
  const n = 8;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col] || 1e-9;
    for (let k = col; k <= n; k++) M[col][k] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let k = col; k <= n; k++) M[r][k] -= factor * M[col][k];
    }
  }
  return M.map((row) => row[n]);
}

function computeMatrix3d(width: number, height: number): string {
  const src: Array<[number, number]> = [
    [0, 0],
    [SRC_W, 0],
    [SRC_W, SRC_H],
    [0, SRC_H],
  ];
  const dst = SCREEN_QUAD.map(([nx, ny]) => [nx * width, ny * height]);

  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [sx, sy] = src[i];
    const [dx, dy] = dst[i];
    A.push([sx, sy, 1, 0, 0, 0, -sx * dx, -sy * dx]);
    b.push(dx);
    A.push([0, 0, 0, sx, sy, 1, -sx * dy, -sy * dy]);
    b.push(dy);
  }

  const [a, b1, c, d, e, f, g, h] = solveLinear8(A, b);
  // Column-major 4x4 matrix3d projecting z=0 plane cleanly
  return `matrix3d(${a}, ${d}, 0, ${g}, ${b1}, ${e}, 0, ${h}, 0, 0, 1, 0, ${c}, ${f}, 0, 1)`;
}

export function LiveWorkspace({ isDark, isActive, reducedMotion }: LiveWorkspaceProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [screenMatrix, setScreenMatrix] = useState<string>('none');
  const [visibleLineCount, setVisibleLineCount] = useState<number>(CODE_SNIPPET.length);

  // Measure workspace frame to align live laptop screen cleanly at every responsive width
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setScreenMatrix(computeMatrix3d(rect.width, rect.height));
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Gentle cycling code activity inside the laptop screen
  useEffect(() => {
    if (reducedMotion) {
      setVisibleLineCount(CODE_SNIPPET.length);
      return;
    }
    if (!isActive) return;

    let step = 3;
    setVisibleLineCount(step);
    const id = window.setInterval(() => {
      step = step >= CODE_SNIPPET.length + 2 ? 2 : step + 1;
      setVisibleLineCount(Math.min(step, CODE_SNIPPET.length));
    }, 620);

    return () => window.clearInterval(id);
  }, [isActive, reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    stageRef.current.style.setProperty('--ws-px', nx.toFixed(3));
    stageRef.current.style.setProperty('--ws-py', ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty('--ws-px', '0');
    stageRef.current.style.setProperty('--ws-py', '0');
  };

  return (
    <div
      ref={stageRef}
      className="about-workspace-stage"
      data-active={isActive && !reducedMotion ? 'true' : 'false'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Decorative terracotta organic backdrop shape */}
      <div className="workspace-terracotta-shape" aria-hidden="true" />
      <div className="workspace-terracotta-ring" aria-hidden="true" />

      {/* Organic rounded image frame with subtle depth & parallax */}
      <div ref={frameRef} className="workspace-photo-frame">
        <img
          src="/assets/about/workspace-day.webp"
          alt="Cozy wooden desk workspace with laptop displaying code, vintage black lamp, stack of books, coffee mug, and hanging plants in warm daylight"
          className="workspace-base-img workspace-img-day"
          loading="lazy"
          decoding="async"
          draggable={false}
        />
        <img
          src="/assets/about/workspace-night.webp"
          alt=""
          aria-hidden="true"
          className="workspace-base-img workspace-img-night"
          loading="lazy"
          decoding="async"
          draggable={false}
        />

        {/* Dappled daylight / breeze light play around top hanging plants */}
        <div className="workspace-plant-breeze" aria-hidden="true" />

        {/* Live illuminated animated code overlay mapped to the laptop screen */}
        <div
          className="workspace-laptop-code"
          aria-hidden="true"
          style={{
            width: `${SRC_W}px`,
            height: `${SRC_H}px`,
            transform: screenMatrix,
          }}
        >
          <div className="code-editor-header">
            <span className="code-tab-active">wearable-ai.ts</span>
            <span className="code-live-badge">LIVE</span>
          </div>
          <div className="code-editor-lines">
            {CODE_SNIPPET.slice(0, visibleLineCount).map((line, idx) => (
              <div key={idx} className="code-line-row">
                <span className="code-line-num">{idx + 1}</span>
                <span className="code-line-text">
                  {line.tokens.map((tk, tIdx) => (
                    <span key={tIdx} className={`code-tok-${tk.kind}`}>
                      {tk.text}
                    </span>
                  ))}
                  {idx === visibleLineCount - 1 && (
                    <span className="code-cursor" />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Warm ambient table lamp cone & filament pulse in Dark Mode */}
        <div className="workspace-lamp-cone" data-dark={isDark ? 'true' : 'false'} aria-hidden="true" />
        <div className="workspace-lamp-bulb" data-dark={isDark ? 'true' : 'false'} aria-hidden="true" />

        {/* Realistic light steam wisps rising directly above the coffee mug */}
        <CoffeeSteam isDark={isDark} isActive={isActive && !reducedMotion} />
      </div>
    </div>
  );
}
