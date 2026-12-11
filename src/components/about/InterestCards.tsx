import { INTEREST_ITEMS, type InterestItem } from '../../config/aboutConfig';

function InterestSvg({ id }: { id: InterestItem['id'] }) {
  switch (id) {
    case 'software':
      return (
        <svg viewBox="0 0 36 36" className="interest-svg" aria-hidden="true">
          <path
            className="interest-code-left"
            d="M14 10L6 18L14 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="interest-code-slash"
            d="M20.5 8L15.5 28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className="interest-code-right"
            d="M22 10L30 18L22 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ai':
      return (
        <svg viewBox="0 0 36 36" className="interest-svg" aria-hidden="true">
          <path
            className="interest-ai-outline"
            d="M13 8a4.5 4.5 0 0 0-4.2 3 4 4 0 0 0-2.8 4.4c0 1.4.6 2.6 1.6 3.5a4.2 4.2 0 0 0 .9 5.5A4 4 0 0 0 13 28h2V8h-2Zm10 0a4.5 4.5 0 0 1 4.2 3 4 4 0 0 1 2.8 4.4c0 1.4-.6 2.6-1.6 3.5a4.2 4.2 0 0 1-.9 5.5A4 4 0 0 1 23 28h-2V8h2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <g className="interest-ai-synapses" fill="currentColor">
            <circle cx="12" cy="14" r="1.7" />
            <circle cx="12.5" cy="21.5" r="1.7" />
            <circle cx="24" cy="14" r="1.7" />
            <circle cx="23.5" cy="21.5" r="1.7" />
            <path d="M13.5 14.5 L22.5 21" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
            <path d="M22.5 14.5 L13.5 21" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
          </g>
        </svg>
      );

    case 'iot':
      return (
        <svg viewBox="0 0 36 36" className="interest-svg" aria-hidden="true">
          <rect
            x="11"
            y="14"
            width="14"
            height="14"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="15" y="18" width="6" height="6" rx="1.2" fill="currentColor" />
          <path
            d="M14.5 14v-2.5M18 14v-2.5M21.5 14v-2.5M14.5 30.5V28M18 30.5V28M21.5 30.5V28M8.5 18.5H11M8.5 23.5H11M25 18.5h2.5M25 23.5h2.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="interest-iot-wave-inner"
            d="M14.5 8.5a5 5 0 0 1 7 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            className="interest-iot-wave-outer"
            d="M11.5 5.5a9.2 9.2 0 0 1 13 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'uiux':
      return (
        <svg viewBox="0 0 36 36" className="interest-svg" aria-hidden="true">
          <path
            className="interest-layer-top"
            d="M18 6.5 29.5 12.5 18 18.5 6.5 12.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            className="interest-layer-mid"
            d="M6.5 18 18 24 29.5 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="interest-layer-bot"
            d="M6.5 23.5 18 29.5 29.5 23.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function InterestCards() {
  return (
    <div className="about-interests-row" aria-label="Areas of Interest">
      {INTEREST_ITEMS.map((item) => (
        <article
          key={item.id}
          className={`interest-item interest-item--${item.id}`}
          data-interest-card=""
        >
          <div className="interest-icon-badge">
            <InterestSvg id={item.id} />
          </div>
          <div className="interest-copy">
            <h4 className="interest-title">{item.title}</h4>
            <p className="interest-desc">{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
