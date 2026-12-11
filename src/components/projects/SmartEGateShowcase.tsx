import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, ShieldCheck, ScanLine } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export type EGatePhase = 'idle' | 'scanning' | 'verifying' | 'granted';

interface SmartEGateShowcaseProps {
  isDark: boolean;
}

const PHASE_COPY: Record<
  EGatePhase,
  {
    screenTitle: string;
    screenCode: string;
    announcement: string;
    stepIndex: number;
  }
> = {
  idle: {
    screenTitle: 'STANDBY MODE',
    screenCode: 'SYS · READY',
    announcement: 'Smart E-Gate is in standby mode. Doors closed.',
    stepIndex: 0,
  },
  scanning: {
    screenTitle: 'CAMERA SCANNING',
    screenCode: 'CV FRAME · 01',
    announcement: 'Simulated camera scanner activated. Scanning optical frame.',
    stepIndex: 1,
  },
  verifying: {
    screenTitle: 'VERIFYING TOKEN',
    screenCode: 'IOT RELAY · WAIT',
    announcement: 'Simulated verification check in progress.',
    stepIndex: 2,
  },
  granted: {
    screenTitle: 'ACCESS GRANTED',
    screenCode: 'GATE · OPEN',
    announcement: 'Verification complete. Access granted. Smart gate doors opening.',
    stepIndex: 3,
  },
};

export function SmartEGateShowcase({ isDark }: SmartEGateShowcaseProps) {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<EGatePhase>('idle');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleStartSimulation = () => {
    if (phase === 'scanning' || phase === 'verifying') return;
    clearTimers();
    setPhase('scanning');

    const scanDuration = reducedMotion ? 320 : 1200;
    const verifyDuration = reducedMotion ? 640 : 2150;

    const t1 = window.setTimeout(() => {
      setPhase('verifying');
    }, scanDuration);

    const t2 = window.setTimeout(() => {
      setPhase('granted');
    }, verifyDuration);

    timersRef.current.push(t1, t2);
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
  };

  const activeCopy = PHASE_COPY[phase];
  const isBusy = phase === 'scanning' || phase === 'verifying';
  const isOpen = phase === 'granted';

  return (
    <div
      className="egate-showcase"
      data-phase={phase}
      data-dark={isDark ? 'true' : 'false'}
    >
      {/* Animated contact shadow anchored directly onto walnut plinth */}
      <div className="egate-plinth-shadow" aria-hidden="true" />

      {/* Realistic Miniature Smart Entrance Gate Hardware */}
      <div className="egate-assembly" aria-label="Miniature Smart E-Gate hardware simulation model">
        {/* Overhead Gantry Bridge + AI Vision Optical Camera Module */}
        <div className="egate-gantry">
          <div className="egate-gantry-plate">
            <span className="egate-serial">E-GATE // CV-IOT</span>
            <div className="egate-camera-pod" aria-hidden="true">
              <div className="egate-ir-ring">
                <span className="ir-dot ir-dot-1" />
                <span className="ir-dot ir-dot-2" />
                <span className="ir-dot ir-dot-3" />
                <span className="ir-dot ir-dot-4" />
              </div>
              <div className="egate-lens-barrel">
                <span className="egate-lens-glass" />
                <span className="egate-lens-glint" />
              </div>
            </div>
            <div className="egate-indicator-bank" aria-hidden="true">
              <span
                className="egate-led led-standby"
                data-lit={phase === 'idle' ? 'true' : 'false'}
              />
              <span
                className="egate-led led-scan"
                data-lit={isBusy ? 'true' : 'false'}
              />
              <span
                className="egate-led led-granted"
                data-lit={isOpen ? 'true' : 'false'}
              />
            </div>
          </div>
          <div className="egate-gantry-brass-trim" aria-hidden="true" />
        </div>

        {/* Gate Frame Body: Stanchions, Portal Passage, Moving Doors & Digital Scanner Pedestal */}
        <div className="egate-portal-row">
          {/* Left Architectural Stanchion Pillar */}
          <div className="egate-pillar egate-pillar-left" aria-hidden="true">
            <div className="pillar-walnut-inlay" />
            <div className="pillar-sensor-slot" />
            <div className="pillar-brass-foot" />
          </div>

          {/* Center Doorway & Articulated Biparting Smart Gate Doors */}
          <div className="egate-doorway">
            {/* Illuminated Entry Backdrop & Threshold Strip */}
            <div className="egate-passage-backdrop" aria-hidden="true">
              <div className="egate-portal-light-halo" />
              <div className="egate-floor-strip" />
            </div>

            {/* Simulated Optical Camera Sweep Cone during scanning */}
            <div className="egate-vision-sweep" aria-hidden="true">
              <span className="egate-laser-beam" />
            </div>

            {/* Left Moving Gate Door */}
            <div
              className="egate-door egate-door-left"
              data-open={isOpen ? 'true' : 'false'}
              aria-hidden="true"
            >
              <div className="door-glass-pane">
                <span className="door-chevron" />
                <span className="door-etch-line" />
              </div>
              <div className="door-brass-stile" />
            </div>

            {/* Right Moving Gate Door */}
            <div
              className="egate-door egate-door-right"
              data-open={isOpen ? 'true' : 'false'}
              aria-hidden="true"
            >
              <div className="door-brass-stile" />
              <div className="door-glass-pane">
                <span className="door-chevron" />
                <span className="door-etch-line" />
              </div>
            </div>

            {/* Granted Overlay Badge Floating Cleanly in Portal */}
            <div className="egate-granted-banner" aria-hidden="true">
              <ShieldCheck size={14} />
              <span>ACCESS GRANTED</span>
            </div>
          </div>

          {/* Right Stanchion Pillar + Integrated Digital Scanner & OLED Terminal */}
          <div className="egate-pillar egate-pillar-right">
            <div className="egate-terminal-chassis">
              {/* Digital Optical Scanner Window */}
              <div className="egate-scanner-pad" aria-hidden="true">
                <div className="scanner-reticle">
                  <span className="reticle-corner rc-tl" />
                  <span className="reticle-corner rc-tr" />
                  <span className="reticle-corner rc-bl" />
                  <span className="reticle-corner rc-br" />
                </div>
                <span className="scanner-sweep-line" />
                <ScanLine size={16} className="scanner-glyph" />
              </div>

              {/* Embedded Hardware OLED Readout */}
              <div className="egate-oled-screen">
                <span className="oled-code">{activeCopy.screenCode}</span>
                <strong className="oled-status">{activeCopy.screenTitle}</strong>
              </div>

              {/* Electronic Status LED Array */}
              <div className="egate-terminal-leds" aria-hidden="true">
                <span className="term-led-label">
                  <i className="term-dot" data-state={isOpen ? 'granted' : isBusy ? 'scan' : 'idle'} />
                  {isOpen ? 'UNLOCKED' : isBusy ? 'SCANNING' : 'LOCKED'}
                </span>
              </div>
            </div>
            <div className="pillar-brass-foot" aria-hidden="true" />
          </div>
        </div>

        {/* Heavy Brushed Steel & Brass Exhibition Threshold Base */}
        <div className="egate-threshold-base" aria-hidden="true">
          <div className="threshold-brass-rail" />
        </div>
      </div>

      {/* Interactive Simulation Console Bar & Telemetry */}
      <div className="egate-console-bar">
        <div className="egate-telemetry-steps" aria-hidden="true">
          {['Camera', 'Scan', 'Verify', 'Access Granted'].map((label, idx) => (
            <span
              key={label}
              className="telemetry-step"
              data-done={activeCopy.stepIndex > idx ? 'true' : 'false'}
              data-active={activeCopy.stepIndex === idx ? 'true' : 'false'}
            >
              <span className="telemetry-dot" />
              <span>{label}</span>
            </span>
          ))}
        </div>

        <div className="egate-action-row">
          <button
            type="button"
            className="exhibit-action-btn exhibit-action-primary"
            onClick={handleStartSimulation}
            disabled={isBusy}
          >
            <Play size={14} aria-hidden="true" />
            <span>
              {phase === 'idle'
                ? 'Start Simulation'
                : phase === 'granted'
                  ? 'Replay Simulation'
                  : phase === 'scanning'
                    ? 'Scanning Frame...'
                    : 'Verifying Access...'}
            </span>
          </button>

          <button
            type="button"
            className="exhibit-action-btn exhibit-action-reset"
            onClick={handleReset}
            disabled={phase === 'idle'}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <p className="showcase-disclaimer">
        Simulation only · No real camera feed or biometric information is accessed.
      </p>

      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {activeCopy.announcement}
      </div>
    </div>
  );
}
