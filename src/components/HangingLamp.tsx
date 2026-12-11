import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HangingLampProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const ANCHOR_X_PCT = 52.875; // x = 423 / 800
const ANCHOR_Y_PCT = 28.1;   // y = 281 / 1000
const REST_TASSEL_TOP_PCT = 84.2; // y = 842 / 1000
const TASSEL_WIDTH_PCT = 9.625;   // 77 / 800

export function HangingLamp({ isDark, onToggleTheme }: HangingLampProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cordRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const [isDragging, setIsDragging] = useState(false);
  const [hasTriggeredCue, setHasTriggeredCue] = useState(false);

  // Spring physics mutable state
  const stateRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    pointerId: -1,
    startClientX: 0,
    startClientY: 0,
    hasToggledThisPull: false,
    rafId: 0,
    lastTime: 0,
  });

  const applyVisualTransform = useCallback(() => {
    const container = containerRef.current;
    const cord = cordRef.current;
    const handle = handleRef.current;
    if (!container || !cord || !handle) return;

    const h = container.clientHeight || 500;
    const restCordPx = ((REST_TASSEL_TOP_PCT - ANCHOR_Y_PCT) / 100) * h;
    const { x, y } = stateRef.current;

    const dy = restCordPx + y;
    const lengthPx = Math.max(20, Math.hypot(x, dy));
    const angleRad = Math.atan2(-x, dy);

    cord.style.height = `${lengthPx.toFixed(2)}px`;
    cord.style.transform = `translateX(-50%) rotate(${angleRad.toFixed(4)}rad)`;

    handle.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${(angleRad * 0.7).toFixed(4)}rad)`;
  }, []);

  const stopLoop = useCallback(() => {
    if (stateRef.current.rafId) {
      cancelAnimationFrame(stateRef.current.rafId);
      stateRef.current.rafId = 0;
    }
  }, []);

  const startSpringLoop = useCallback(() => {
    if (stateRef.current.rafId) return;
    stateRef.current.lastTime = performance.now();

    const step = (now: number) => {
      const s = stateRef.current;
      const dt = Math.min(0.032, Math.max(0.001, (now - s.lastTime) / 1000));
      s.lastTime = now;

      if (!s.dragging) {
        if (reducedMotion) {
          s.x = 0;
          s.y = 0;
          s.vx = 0;
          s.vy = 0;
        } else {
          // Damped Hooke's law spring physics
          const stiffnessY = 290;
          const dampingY = 14.5;
          const stiffnessX = 180;
          const dampingX = 10.5;

          const ay = -stiffnessY * s.y - dampingY * s.vy;
          const ax = -stiffnessX * s.x - dampingX * s.vx;

          s.vy += ay * dt;
          s.vx += ax * dt;
          s.y += s.vy * dt;
          s.x += s.vx * dt;
        }
      }

      applyVisualTransform();

      const settled =
        !s.dragging &&
        Math.abs(s.x) < 0.08 &&
        Math.abs(s.y) < 0.08 &&
        Math.abs(s.vx) < 0.4 &&
        Math.abs(s.vy) < 0.4;

      if (settled) {
        s.x = 0;
        s.y = 0;
        s.vx = 0;
        s.vy = 0;
        applyVisualTransform();
        s.rafId = 0;
        return;
      }

      s.rafId = requestAnimationFrame(step);
    };

    stateRef.current.rafId = requestAnimationFrame(step);
  }, [applyVisualTransform, reducedMotion]);

  useEffect(() => {
    applyVisualTransform();
    const onResize = () => applyVisualTransform();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      stopLoop();
    };
  }, [applyVisualTransform, stopLoop]);

  const getPullThreshold = () => {
    const h = containerRef.current?.clientHeight || 500;
    return Math.max(30, h * 0.095);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);

    const s = stateRef.current;
    s.dragging = true;
    s.pointerId = e.pointerId;
    s.startClientX = e.clientX - s.x;
    s.startClientY = e.clientY - s.y;
    s.vx = 0;
    s.vy = 0;
    s.hasToggledThisPull = false;

    setIsDragging(true);
    setHasTriggeredCue(false);
    startSpringLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = stateRef.current;
    if (!s.dragging || s.pointerId !== e.pointerId) return;

    const rawY = Math.max(0, e.clientY - s.startClientY);
    const rawX = e.clientX - s.startClientX;

    // Progressive elastic resistance as the rope approaches max pull
    const maxPull = 112;
    const dampedY = maxPull * (1 - Math.exp(-rawY / 88));
    const dampedX = 28 * Math.tanh(rawX / 45);

    s.y = dampedY;
    s.x = dampedX;

    const threshold = getPullThreshold();
    if (!s.hasToggledThisPull && dampedY >= threshold) {
      s.hasToggledThisPull = true;
      setHasTriggeredCue(true);
      onToggleTheme();
    }

    applyVisualTransform();
  };

  const endDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = stateRef.current;
    if (!s.dragging || s.pointerId !== e.pointerId) return;
    s.dragging = false;
    s.pointerId = -1;
    s.hasToggledThisPull = false;
    setIsDragging(false);
    setHasTriggeredCue(false);
    startSpringLoop();
  };

  const handleKeyToggle = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    onToggleTheme();
    if (!reducedMotion) {
      const s = stateRef.current;
      s.y = Math.max(s.y, getPullThreshold() * 0.95);
      s.vy = 180;
      startSpringLoop();
    }
  };

  return (
    <div ref={containerRef} className="lamp-anchor">
      <div className="lamp-body-wrap">
        {/* Warm radial glow behind & around Edison bulb in dark mode */}
        <div className="lamp-bulb-glow" aria-hidden="true" />

        {/* Stationary wooden branch & Edison bulb */}
        <img
          src="/assets/lamp-body.png"
          alt="Handcrafted wooden hanging lamp with Edison bulb"
          className="lamp-body-img"
          draggable={false}
        />

        {/* Realistic unlit bulb darkening layer in light mode */}
        <div className="lamp-bulb-off-mask" aria-hidden="true" />

        {/* Filament bloom in dark mode */}
        <div className="lamp-bulb-filament-bloom" aria-hidden="true" />

        {/* Separate interactive hanging switch rope */}
        <div className="lamp-rope-layer">
          <div
            ref={cordRef}
            className="lamp-rope-cord"
            aria-hidden="true"
            style={{
              left: `${ANCHOR_X_PCT}%`,
              top: `${ANCHOR_Y_PCT}%`,
              backgroundImage: "url('/assets/lamp-rope-tile.png')",
            }}
          />

          <button
            ref={handleRef}
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={
              isDark
                ? 'Pull hanging lamp rope to switch back to light mode'
                : 'Pull hanging lamp rope to switch to dark mode'
            }
            className="lamp-rope-handle"
            style={{
              left: `${ANCHOR_X_PCT}%`,
              top: `${REST_TASSEL_TOP_PCT}%`,
              width: `max(44px, ${TASSEL_WIDTH_PCT}%)`,
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={handleKeyToggle}
          >
            <img
              src="/assets/lamp-tassel.png"
              alt=""
              draggable={false}
              className="lamp-tassel-img"
              style={{
                width: `clamp(16px, ${TASSEL_WIDTH_PCT * 0.2083}vw, 39px)`,
              }}
            />
          </button>

          <span
            className="lamp-pull-cue"
            data-dragging={isDragging ? 'true' : 'false'}
            aria-hidden="true"
          >
            {hasTriggeredCue
              ? isDark
                ? 'Lights on'
                : 'Lights off'
              : isDragging
                ? 'Release'
                : isDark
                  ? 'Pull for light mode'
                  : 'Pull for dark mode'}
          </span>
        </div>
      </div>
    </div>
  );
}
