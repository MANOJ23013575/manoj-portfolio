import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TIMELINE_DATA } from '../../config/aboutConfig';

export function EducationTimeline() {
  const [selectedId, setSelectedId] = useState<string>('btech');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;

  return (
    <div className="about-timeline-col" data-about-reveal="">
      <div className="timeline-header">
        <h3 className="timeline-heading">{TIMELINE_DATA.heading}</h3>
        <p className="timeline-subtitle">{TIMELINE_DATA.subtitle}</p>
      </div>

      <ol className="timeline-list" aria-label="Education and Experience Timeline">
        {TIMELINE_DATA.milestones.map((item) => {
          const isActive = item.id === activeId;
          const isSelected = item.id === selectedId;

          return (
            <li
              key={item.id}
              className="timeline-item"
              data-active={isActive ? 'true' : 'false'}
              data-selected={isSelected ? 'true' : 'false'}
              data-timeline-card=""
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
            >
              <span className="timeline-node" aria-hidden="true">
                <span className="timeline-node-dot" />
              </span>

              <button
                type="button"
                className="timeline-card-btn"
                aria-expanded={isActive}
                onClick={() => setSelectedId(item.id)}
              >
                <div className="timeline-card-top">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-metric-pill">{item.metric}</span>
                </div>

                <div className="timeline-card-title-row">
                  <h4 className="timeline-card-role">{item.roleOrDegree}</h4>
                  <ChevronDown
                    size={16}
                    className="timeline-card-chevron"
                    aria-hidden="true"
                  />
                </div>

                <p className="timeline-card-org">{item.institution}</p>

                <div className="timeline-card-details-wrap">
                  <div className="timeline-card-details-inner">
                    {item.details.map((line, i) => (
                      <p key={i} className="timeline-card-detail-line">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
