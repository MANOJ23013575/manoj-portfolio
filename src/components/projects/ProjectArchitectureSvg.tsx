import type { ProjectId } from '../../config/projectsConfig';

export function ProjectArchitectureSvg({ projectId }: { projectId: ProjectId }) {
  if (projectId === 'smart-egate') {
    return (
      <svg
        className="arch-diagram-svg"
        viewBox="0 0 680 230"
        role="img"
        aria-label="Smart E-Gate System Architecture: Optical Camera to Python Computer Vision to ESP32 and Arduino to Motorized Gate Control"
      >
        {/* Connection Paths */}
        <path d="M 155 115 L 205 115" className="arch-flow-line" />
        <path d="M 345 115 L 395 115" className="arch-flow-line" />
        <path d="M 525 115 L 570 115" className="arch-flow-line" />
        <polygon points="203,110 212,115 203,120" className="arch-arrow" />
        <polygon points="393,110 402,115 393,120" className="arch-arrow" />
        <polygon points="568,110 577,115 568,120" className="arch-arrow" />

        {/* Node 1: Optical Camera */}
        <g transform="translate(20, 62)">
          <rect width="135" height="106" rx="3" className="arch-box" />
          <text x="14" y="26" className="arch-kicker">01 · INPUT</text>
          <text x="14" y="52" className="arch-title">Optical Camera</text>
          <text x="14" y="72" className="arch-sub">Live Frame Capture</text>
          <text x="14" y="88" className="arch-sub">Entry Checkpoint</text>
        </g>

        {/* Node 2: Python Computer Vision */}
        <g transform="translate(212, 52)">
          <rect width="135" height="126" rx="3" className="arch-box arch-box--accent" />
          <text x="14" y="26" className="arch-kicker">02 · VISION</text>
          <text x="14" y="52" className="arch-title">Python CV Engine</text>
          <text x="14" y="74" className="arch-sub">Object &amp; Token</text>
          <text x="14" y="90" className="arch-sub">Verification Logic</text>
          <text x="14" y="108" className="arch-sub">Decision Signal</text>
        </g>

        {/* Node 3: Microcontroller */}
        <g transform="translate(402, 52)">
          <rect width="125" height="126" rx="3" className="arch-box" />
          <text x="14" y="26" className="arch-kicker">03 · BRIDGE</text>
          <text x="14" y="52" className="arch-title">ESP32 / Arduino</text>
          <text x="14" y="74" className="arch-sub">Serial &amp; Wi-Fi</text>
          <text x="14" y="90" className="arch-sub">IoT Telemetry</text>
          <text x="14" y="108" className="arch-sub">Relay Trigger</text>
        </g>

        {/* Node 4: Gate Control */}
        <g transform="translate(577, 62)">
          <rect width="88" height="106" rx="3" className="arch-box" />
          <text x="12" y="26" className="arch-kicker">04 · ACT</text>
          <text x="12" y="52" className="arch-title">E-Gate</text>
          <text x="12" y="72" className="arch-sub">Motorized</text>
          <text x="12" y="88" className="arch-sub">Barrier</text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="arch-diagram-svg"
      viewBox="0 0 680 230"
      role="img"
      aria-label="yourRoommate System Architecture: React Client to Google Auth and Firebase to Roommate Matching to WhatsApp Connect"
    >
      <path d="M 155 115 L 205 115" className="arch-flow-line" />
      <path d="M 345 115 L 395 115" className="arch-flow-line" />
      <path d="M 525 115 L 570 115" className="arch-flow-line" />
      <polygon points="203,110 212,115 203,120" className="arch-arrow" />
      <polygon points="393,110 402,115 393,120" className="arch-arrow" />
      <polygon points="568,110 577,115 568,120" className="arch-arrow" />

      <g transform="translate(20, 62)">
        <rect width="135" height="106" rx="3" className="arch-box arch-box--accent" />
        <text x="14" y="26" className="arch-kicker">01 · CLIENT</text>
        <text x="14" y="52" className="arch-title">React Web App</text>
        <text x="14" y="72" className="arch-sub">Responsive UI</text>
        <text x="14" y="88" className="arch-sub">Preference Filters</text>
      </g>

      <g transform="translate(212, 52)">
        <rect width="135" height="126" rx="3" className="arch-box" />
        <text x="14" y="26" className="arch-kicker">02 · AUTH</text>
        <text x="14" y="52" className="arch-title">Google Auth</text>
        <text x="14" y="74" className="arch-sub">Firebase Auth</text>
        <text x="14" y="90" className="arch-sub">Verified User</text>
        <text x="14" y="108" className="arch-sub">Session State</text>
      </g>

      <g transform="translate(402, 52)">
        <rect width="125" height="126" rx="3" className="arch-box" />
        <text x="14" y="26" className="arch-kicker">03 · DATA</text>
        <text x="14" y="52" className="arch-title">Firebase DB</text>
        <text x="14" y="74" className="arch-sub">Profile Store</text>
        <text x="14" y="90" className="arch-sub">Roommate</text>
        <text x="14" y="108" className="arch-sub">Matching Query</text>
      </g>

      <g transform="translate(577, 62)">
        <rect width="88" height="106" rx="3" className="arch-box" />
        <text x="12" y="26" className="arch-kicker">04 · CHAT</text>
        <text x="12" y="52" className="arch-title">WhatsApp</text>
        <text x="12" y="72" className="arch-sub">Direct</text>
        <text x="12" y="88" className="arch-sub">Handoff</text>
      </g>
    </svg>
  );
}
