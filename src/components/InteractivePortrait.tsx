import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface EyeSpec {
  id: 'left' | 'right';
  maskUrl: string;
  scleraUrl: string;
  irisUrl: string;
  /** Exact percentage bounding box aligned to 2734x2160 portrait.png */
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

const EYE_SPECS: EyeSpec[] = [
  {
    id: 'left',
    maskUrl: "url('/assets/eye-mask-left.png')",
    scleraUrl: '/assets/eye-sclera-left.png',
    irisUrl: '/assets/eye-iris-left.png',
    style: {
      left: '46.4521%',
      top: '39.7222%',
      width: '6.4009%',
      height: '2.9630%',
    },
  },
  {
    id: 'right',
    maskUrl: "url('/assets/eye-mask-right.png')",
    scleraUrl: '/assets/eye-sclera-right.png',
    irisUrl: '/assets/eye-iris-right.png',
    style: {
      left: '59.0710%',
      top: '39.7222%',
      width: '6.4009%',
      height: '2.9630%',
    },
  },
];

// Maximum iris travel in % of the 175x64 localized eye layer (~10px horizontal, ~4.2px vertical)
const MAX_OFFSET_X_PCT = 5.8;
const MAX_OFFSET_Y_PCT = 6.4;

export function InteractivePortrait() {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const leftLayerRef = useRef<HTMLDivElement>(null);
  const rightLayerRef = useRef<HTMLDivElement>(null);
  const leftIrisRef = useRef<HTMLImageElement>(null);
  const rightIrisRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const setEyeState = (xPct: number, yPct: number) => {
      const mag = Math.hypot(xPct / MAX_OFFSET_X_PCT, yPct / MAX_OFFSET_Y_PCT);
      const overlayOpacity = mag < 0.015 ? '0' : String(Math.min(1, mag * 6));
      const transform = `translate3d(${xPct.toFixed(3)}%, ${yPct.toFixed(3)}%, 0)`;

      if (leftLayerRef.current) leftLayerRef.current.style.opacity = overlayOpacity;
      if (rightLayerRef.current) rightLayerRef.current.style.opacity = overlayOpacity;
      if (leftIrisRef.current) leftIrisRef.current.style.transform = transform;
      if (rightIrisRef.current) rightIrisRef.current.style.transform = transform;
    };

    if (reducedMotion || !finePointerQuery.matches) {
      setEyeState(0, 0);
      return;
    }

    const isTrackingAllowed = () => finePointerQuery.matches && !reducedMotion;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastTime = performance.now();

    const startLoop = () => {
      if (rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const lerpFactor = 1 - Math.exp(-dt * 12);
      currentX += (targetX - currentX) * lerpFactor;
      currentY += (targetY - currentY) * lerpFactor;

      if (
        Math.abs(targetX - currentX) < 0.01 &&
        Math.abs(targetY - currentY) < 0.01
      ) {
        currentX = targetX;
        currentY = targetY;
        setEyeState(currentX, currentY);
        rafId = 0;
        return;
      }

      setEyeState(currentX, currentY);
      rafId = requestAnimationFrame(step);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isTrackingAllowed()) return;
      const stage = stageRef.current;
      if (!stage) return;

      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Eye bridge midpoint is ~55.96% across and ~41.15% down in 2734x2160 portrait
      const originX = rect.left + rect.width * 0.5596;
      const originY = rect.top + rect.height * 0.4115;

      const dx = e.clientX - originX;
      const dy = e.clientY - originY;

      // Normalize softly across viewport distances so near-face and far-corner tracking feel natural
      const normScaleX = Math.max(240, window.innerWidth * 0.42);
      const normScaleY = Math.max(180, window.innerHeight * 0.42);

      let nx = dx / normScaleX;
      let ny = dy / normScaleY;

      // Smooth compression inside unit ellipse so movement never exceeds anatomical lid bounds
      const radial = Math.hypot(nx, ny);
      if (radial > 1) {
        const damped = Math.tanh(radial * 0.92);
        nx = (nx / radial) * damped;
        ny = (ny / radial) * damped;
      }

      targetX = nx * MAX_OFFSET_X_PCT;
      targetY = ny * MAX_OFFSET_Y_PCT;
      startLoop();
    };

    const resetGaze = () => {
      targetX = 0;
      targetY = 0;
      startLoop();
    };

    const handleCapabilityChange = () => {
      if (!isTrackingAllowed()) {
        targetX = 0;
        targetY = 0;
        currentX = 0;
        currentY = 0;
        setEyeState(0, 0);
      }
    };

    setEyeState(0, 0);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', resetGaze);
    window.addEventListener('blur', resetGaze);
    finePointerQuery.addEventListener('change', handleCapabilityChange);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', resetGaze);
      window.removeEventListener('blur', resetGaze);
      finePointerQuery.removeEventListener('change', handleCapabilityChange);
    };
  }, [reducedMotion]);

  return (
    <div ref={stageRef} className="portrait-layer" data-testid="portrait-container">
      <img
        src="/assets/portrait.png"
        alt="Portrait of Manoj K"
        draggable={false}
        className="portrait-img"
      />

      {EYE_SPECS.map((eye) => {
        const isLeft = eye.id === 'left';
        return (
          <div
            key={eye.id}
            ref={isLeft ? leftLayerRef : rightLayerRef}
            className="eye-layer"
            aria-hidden="true"
            data-testid={`eye-layer-${eye.id}`}
            style={{
              ...eye.style,
              maskImage: eye.maskUrl,
              WebkitMaskImage: eye.maskUrl,
            }}
          >
            <img
              src={eye.scleraUrl}
              alt=""
              draggable={false}
              className="eye-sclera"
            />
            <img
              ref={isLeft ? leftIrisRef : rightIrisRef}
              src={eye.irisUrl}
              alt=""
              draggable={false}
              className="eye-iris"
              data-testid={`eye-iris-${eye.id}`}
            />
          </div>
        );
      })}
    </div>
  );
}
