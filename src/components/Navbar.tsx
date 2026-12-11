import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV_ITEMS, type NavSectionId } from '../config/heroConfig';

interface NavbarProps {
  activeSection: NavSectionId;
  scrolledPastHero?: boolean;
  onSelectSection: (section: NavSectionId) => void;
}

export function Navbar({
  activeSection,
  scrolledPastHero = false,
  onSelectSection,
}: NavbarProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ x: number; y: number; width: number }>({
    x: 0,
    y: 0,
    width: 0,
  });

  const updateIndicator = () => {
    const listEl = listRef.current;
    const activeBtn = btnRefs.current[activeSection];
    if (!listEl || !activeBtn) return;

    const listRect = listEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    setIndicator({
      x: btnRect.left - listRect.left,
      y: btnRect.bottom - listRect.top,
      width: btnRect.width,
    });
  };

  useLayoutEffect(() => {
    updateIndicator();
  }, [activeSection, scrolledPastHero]);

  useEffect(() => {
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection, scrolledPastHero]);

  return (
    <header
      className="hero-header"
      data-scrolled={scrolledPastHero ? 'true' : 'false'}
    >
      <nav aria-label="Primary">
        <ul ref={listRef} className="hero-nav-list">
          {NAV_ITEMS.map((item) => {
            const isCurrent = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  ref={(el) => {
                    btnRefs.current[item.id] = el;
                  }}
                  type="button"
                  className="hero-nav-btn"
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => onSelectSection(item.id)}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
          <span
            aria-hidden="true"
            className="hero-nav-indicator"
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
            }}
          />
        </ul>
      </nav>
    </header>
  );
}
