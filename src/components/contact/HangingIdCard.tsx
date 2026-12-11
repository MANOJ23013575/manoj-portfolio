import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CARD_DATA, M2V_BRAND } from '../../config/contactConfig';

interface HangingIdCardProps {
  isActive: boolean;
  reducedMotion: boolean;
}

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  frontAngle: number;
  frontAngVel: number;
  rearAngle: number;
  rearAngVel: number;
  dragging: boolean;
  startClientX: number;
  startClientY: number;
  startX: number;
  startY: number;
  lastClientX: number;
  lastTime: number;
  movedDistance: number;
}

const MAX_X = 110;
const MIN_Y = -22;
const MAX_Y = 98;
const REST_REAR_DEG = -8.5;

export function HangingIdCard({ isActive, reducedMotion }: HangingIdCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const clipGroupRef = useRef<HTMLDivElement>(null);
  const frontPivotRef = useRef<HTMLDivElement>(null);
  const rearPivotRef = useRef<HTMLDivElement>(null);
  const strapLeftRef = useRef<SVGPathElement>(null);
  const strapRightRef = useRef<SVGPathElement>(null);

  const rafRef = useRef<number>(0);
  const lastTapRef = useRef<number>(0);

  const physRef = useRef<PhysicsState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    frontAngle: 0,
    frontAngVel: 0,
    rearAngle: REST_REAR_DEG,
    rearAngVel: 0,
    dragging: false,
    startClientX: 0,
    startClientY: 0,
    startX: 0,
    startY: 0,
    lastClientX: 0,
    lastTime: 0,
    movedDistance: 0,
  });

  const applyDomTransforms = useCallback(() => {
    const p = physRef.current;

    if (clipGroupRef.current) {
      const clipRot = p.x * 0.12 + p.frontAngle * 0.25;
      clipGroupRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(
        2
      )}px, 0) rotate(${clipRot.toFixed(2)}deg)`;
    }

    if (frontPivotRef.current) {
      frontPivotRef.current.style.transform = `rotate(${p.frontAngle.toFixed(2)}deg)`;
    }

    if (rearPivotRef.current) {
      rearPivotRef.current.style.transform = `rotate(${p.rearAngle.toFixed(2)}deg)`;
    }

    // Update curved woven lanyard SVG paths (viewBox 0 0 320 200, anchor at x=160, y=152+y)
    const anchorX = 160 + p.x;
    const anchorY = 152 + p.y;
    const ctrlX = 160 + p.x * 0.42;
    const ctrlY = 78 + p.y * 0.48;

    if (strapLeftRef.current) {
      strapLeftRef.current.setAttribute(
        'd',
        `M 118 -8 Q ${(ctrlX - 18).toFixed(1)} ${ctrlY.toFixed(1)} ${(anchorX - 4).toFixed(
          1
        )} ${anchorY.toFixed(1)}`
      );
    }
    if (strapRightRef.current) {
      strapRightRef.current.setAttribute(
        'd',
        `M 202 -8 Q ${(ctrlX + 18).toFixed(1)} ${ctrlY.toFixed(1)} ${(anchorX + 4).toFixed(
          1
        )} ${anchorY.toFixed(1)}`
      );
    }
  }, []);

  const stepPhysics = useCallback(() => {
    const p = physRef.current;
    if (!isActive || reducedMotion) {
      rafRef.current = 0;
      return;
    }

    const dt = 1 / 60;

    if (!p.dragging) {
      // Elastic lanyard spring return + damping
      const stiffness = 175;
      const damping = 11.5;
      const ax = -stiffness * p.x - damping * p.vx;
      const ay = -stiffness * 1.15 * p.y - damping * p.vy;

      p.vx += ax * dt;
      p.vy += ay * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Front card pendulum coupled to horizontal acceleration
      const targetFrontAngle = Math.max(-24, Math.min(24, -p.vx * 0.025 + p.x * 0.09));
      const fAcc = 120 * (targetFrontAngle - p.frontAngle) - 6.8 * p.frontAngVel;
      p.frontAngVel += fAcc * dt;
      p.frontAngle += p.frontAngVel * dt;

      // Rear M2V card independent secondary swing
      const targetRearAngle = REST_REAR_DEG + p.frontAngle * 0.55 - p.vx * 0.015;
      const rAcc = 95 * (targetRearAngle - p.rearAngle) - 6.2 * p.rearAngVel;
      p.rearAngVel += rAcc * dt;
      p.rearAngle += p.rearAngVel * dt;
    } else {
      // While dragging: cards trail naturally with inertia
      const targetFront = Math.max(-22, Math.min(22, -p.vx * 0.018 + p.x * 0.07));
      p.frontAngle += (targetFront - p.frontAngle) * 0.22;
      const targetRear = REST_REAR_DEG + p.frontAngle * 0.65;
      p.rearAngle += (targetRear - p.rearAngle) * 0.16;
    }

    applyDomTransforms();

    const settled =
      !p.dragging &&
      Math.abs(p.x) < 0.08 &&
      Math.abs(p.y) < 0.08 &&
      Math.abs(p.vx) < 0.15 &&
      Math.abs(p.vy) < 0.15 &&
      Math.abs(p.frontAngle) < 0.08 &&
      Math.abs(p.frontAngVel) < 0.15 &&
      Math.abs(p.rearAngle - REST_REAR_DEG) < 0.08 &&
      Math.abs(p.rearAngVel) < 0.15;

    if (settled) {
      p.x = 0;
      p.y = 0;
      p.vx = 0;
      p.vy = 0;
      p.frontAngle = 0;
      p.frontAngVel = 0;
      p.rearAngle = REST_REAR_DEG;
      p.rearAngVel = 0;
      applyDomTransforms();
      rafRef.current = 0;
      return;
    }

    rafRef.current = requestAnimationFrame(stepPhysics);
  }, [isActive, reducedMotion, applyDomTransforms]);

  const ensureLoop = useCallback(() => {
    if (rafRef.current === 0 && !reducedMotion && isActive) {
      rafRef.current = requestAnimationFrame(stepPhysics);
    }
  }, [stepPhysics, reducedMotion, isActive]);

  useEffect(() => {
    applyDomTransforms();
    return () => {
      if (rafRef.current !== 0) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [applyDomTransforms]);

  // Pause physics loop when section leaves viewport
  useEffect(() => {
    if (!isActive && rafRef.current !== 0) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, [isActive]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a, button')) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    const p = physRef.current;
    p.dragging = true;
    p.startClientX = e.clientX;
    p.startClientY = e.clientY;
    p.startX = p.x;
    p.startY = p.y;
    p.lastClientX = e.clientX;
    p.lastTime = performance.now();
    p.movedDistance = 0;

    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = 'true';
    ensureLoop();
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physRef.current;
    if (!p.dragging) return;

    const dx = e.clientX - p.startClientX;
    const dy = e.clientY - p.startClientY;
    p.movedDistance = Math.max(p.movedDistance, Math.hypot(dx, dy));

    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastTime) / 1000);
    p.vx = (e.clientX - p.lastClientX) / dt;
    p.lastClientX = e.clientX;
    p.lastTime = now;

    // Elastic resistance near limits
    const rawX = p.startX + dx;
    const rawY = p.startY + dy;
    p.x = Math.max(-MAX_X, Math.min(MAX_X, rawX));
    p.y = Math.max(MIN_Y, Math.min(MAX_Y, rawY));

    if (reducedMotion) {
      applyDomTransforms();
    }
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = physRef.current;
    if (!p.dragging) return;
    p.dragging = false;
    delete e.currentTarget.dataset.dragging;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Detect double-tap / double-click without drag to flip card
    if (p.movedDistance < 6) {
      const now = performance.now();
      if (now - lastTapRef.current < 340) {
        setIsFlipped((prev) => !prev);
        lastTapRef.current = 0;
      } else {
        lastTapRef.current = now;
      }
    }

    ensureLoop();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <div ref={stageRef} className="lanyard-stage">
      {/* Woven Forest-Green Lanyard SVG */}
      <svg
        className="lanyard-svg"
        viewBox="0 0 320 200"
        preserveAspectRatio="xMidYMin slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="lanyard-weave"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="6" height="6" fill="#17392B" />
            <path d="M 0 3 L 6 3" stroke="#1f4c3a" strokeWidth="1.4" />
            <path d="M 3 0 L 3 6" stroke="#112b20" strokeWidth="1" />
          </pattern>
        </defs>

        <path
          ref={strapLeftRef}
          d="M 118 -8 Q 142 78 156 152"
          fill="none"
          stroke="url(#lanyard-weave)"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          ref={strapRightRef}
          d="M 202 -8 Q 178 78 164 152"
          fill="none"
          stroke="url(#lanyard-weave)"
          strokeWidth="17"
          strokeLinecap="round"
        />
      </svg>

      {/* Physics-Driven Clip, Charms & Double PVC Cards */}
      <div
        ref={clipGroupRef}
        className="lanyard-rig"
        tabIndex={0}
        role="group"
        aria-label="Interactive hanging identity card for Manoj K. Drag to swing or press Enter to flip."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        {/* Stainless-Steel ID Card Swivel Clip */}
        <div className="swivel-clip" aria-hidden="true">
          <div className="steel-crimp" />
          <div className="steel-swivel-barrel" />
          <div className="steel-jaw-clasp" />
          <div className="steel-pin-rivet" />
        </div>

        {/* Rear Card: Deep Forest-Green M2V Technology PVC Card */}
        <div ref={rearPivotRef} className="id-card-pivot id-card-pivot--rear">
          <div className="pvc-card pvc-card--m2v">
            <div className="pvc-slot-hole" aria-hidden="true" />
            <div className="m2v-rear-inner">
              <div className="m2v-rear-logo-badge">
                <img
                  src={M2V_BRAND.logoSrc}
                  alt="M2V Technology"
                  className="m2v-rear-logo"
                  draggable={false}
                />
              </div>
              <p className="m2v-rear-name">{M2V_BRAND.name}</p>
            </div>
          </div>
        </div>

        {/* Front Card: Flippable Personal PVC ID Card */}
        <div ref={frontPivotRef} className="id-card-pivot id-card-pivot--front">
          <div
            className="pvc-flipper"
            data-flipped={isFlipped ? 'true' : 'false'}
          >
            {/* FRONT FACE */}
            <div className="pvc-card pvc-card--front">
              <div className="pvc-slot-hole" aria-hidden="true" />

              <div className="pvc-front-upper">
                <img
                  src={CONTACT_CARD_DATA.portraitSrc}
                  alt="Portrait of Manoj K"
                  className="pvc-portrait"
                  draggable={false}
                />
              </div>

              <div className="pvc-front-lower">
                <h3 className="pvc-name">{CONTACT_CARD_DATA.name}</h3>
                <p className="pvc-role">{CONTACT_CARD_DATA.role}</p>
                <p className="pvc-sub">{CONTACT_CARD_DATA.subtitle}</p>
                <p className="pvc-affil">{CONTACT_CARD_DATA.affiliation}</p>

                <div className="pvc-social-row">
                  {CONTACT_CARD_DATA.socials.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="pvc-social-icon"
                      aria-label={`Manoj K on ${soc.label}`}
                    >
                      {soc.id === 'instagram' ? (
                        <Instagram size={15} aria-hidden="true" />
                      ) : (
                        <Linkedin size={15} aria-hidden="true" />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* REVERSE FACE */}
            <div className="pvc-card pvc-card--reverse">
              <div className="pvc-slot-hole" aria-hidden="true" />
              <div className="pvc-reverse-body">
                <p className="pvc-rev-kicker">ACADEMIC CREDENTIALS</p>
                <h3 className="pvc-rev-name">{CONTACT_CARD_DATA.name}</h3>
                <div className="pvc-rev-rule" aria-hidden="true" />
                <p className="pvc-rev-degree">{CONTACT_CARD_DATA.reverse.degree}</p>
                <p className="pvc-rev-college">{CONTACT_CARD_DATA.reverse.college}</p>
                <div className="pvc-rev-meta">
                  <span>{CONTACT_CARD_DATA.reverse.graduated}</span>
                  <span>{CONTACT_CARD_DATA.reverse.cgpa}</span>
                </div>
                <a
                  href={`mailto:${CONTACT_CARD_DATA.email}`}
                  className="pvc-rev-email-btn"
                  aria-label={`Email ${CONTACT_CARD_DATA.email}`}
                >
                  <Mail size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
