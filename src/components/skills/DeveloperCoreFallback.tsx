import type { SkillCoreCategory } from '../../config/skillsConfig';
import { TechLogo } from './TechLogos';

interface DeveloperCoreFallbackProps {
  category: SkillCoreCategory;
  selectedSkillId: string | null;
  hoveredSkillId: string | null;
  isDark: boolean;
  onSelectSkill: (skillId: string | null) => void;
  onHoverSkill: (skillId: string | null) => void;
}

export function DeveloperCoreFallback({
  category,
  selectedSkillId,
  hoveredSkillId,
  isDark,
  onSelectSkill,
  onHoverSkill,
}: DeveloperCoreFallbackProps) {
  const count = category.skills.length;

  return (
    <div
      className="core-fallback-stage"
      data-dark={isDark ? 'true' : 'false'}
      aria-label="Interactive technology core"
    >
      <div className="core-fallback-rings" aria-hidden="true">
        <span className="core-fallback-ring core-fallback-ring--1" />
        <span className="core-fallback-ring core-fallback-ring--2" />
        <span className="core-fallback-ring core-fallback-ring--3" />
      </div>

      <div className="core-fallback-sphere" aria-hidden="true">
        <div className="core-fallback-nucleus" />
      </div>

      <div className="core-fallback-nodes">
        {category.skills.map((skill, idx) => {
          const angle = (idx / Math.max(count, 1)) * Math.PI * 2 - Math.PI / 2;
          const xPct = 50 + Math.cos(angle) * 38;
          const yPct = 50 + Math.sin(angle) * 35;
          const isSelected = selectedSkillId === skill.id;
          const isHovered = hoveredSkillId === skill.id;

          return (
            <button
              key={skill.id}
              type="button"
              className="core-fallback-node"
              style={{
                left: `${xPct}%`,
                top: `${yPct}%`,
              }}
              data-selected={isSelected ? 'true' : 'false'}
              data-hovered={isHovered ? 'true' : 'false'}
              aria-pressed={isSelected}
              aria-label={`Inspect ${skill.name}`}
              onMouseEnter={() => onHoverSkill(skill.id)}
              onMouseLeave={() => onHoverSkill(null)}
              onClick={() => onSelectSkill(isSelected ? null : skill.id)}
            >
              <TechLogo logo={skill.logo} size={28} />
              <span className="core-fallback-node-label">{skill.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
