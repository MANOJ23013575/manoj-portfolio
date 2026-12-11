import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import gsap from 'gsap';
import {
  SKILL_CORE_CATEGORIES,
  SKILLS_CORE_COPY,
  type SkillCategoryId,
} from '../../config/skillsConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import {
  CanvasErrorBoundary,
  DeveloperCoreScene,
  detectWebGLSupport,
} from './DeveloperCoreScene';
import { DeveloperCoreFallback } from './DeveloperCoreFallback';
import { TechLogo } from './TechLogos';

interface SkillsSectionProps {
  isDark: boolean;
  isActive: boolean;
}

export const SkillsSection = forwardRef<HTMLElement, SkillsSectionProps>(
  function SkillsSection({ isDark, isActive }, forwardedRef) {
    const reducedMotion = useReducedMotion();
    const localRef = useRef<HTMLElement | null>(null);
    const readoutRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const [activeCategoryId, setActiveCategoryId] = useState<SkillCategoryId>('programming');
    const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
    const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
    const [webglSupported] = useState<boolean>(() => detectWebGLSupport());

    const headingId = useId();
    const panelId = useId();

    const activeCategory = useMemo(
      () =>
        SKILL_CORE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
        SKILL_CORE_CATEGORIES[0],
      [activeCategoryId]
    );

    const selectedSkill = useMemo(
      () => activeCategory.skills.find((s) => s.id === selectedSkillId) ?? null,
      [activeCategory, selectedSkillId]
    );

    const setRefs = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    // GSAP editorial reveal on entering Skills section
    useEffect(() => {
      const section = localRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        if (reducedMotion) {
          gsap.set('[data-core-reveal]', { opacity: 1, y: 0 });
          return;
        }
        if (!isActive) return;

        gsap.fromTo(
          '[data-core-reveal]',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, section);

      return () => ctx.revert();
    }, [isActive, reducedMotion]);

    // Subtle GSAP text transition when category or selected technology changes
    useEffect(() => {
      const el = readoutRef.current;
      if (!el || reducedMotion) return;

      gsap.fromTo(
        el,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.36, ease: 'power2.out', clearProps: 'transform' }
      );
    }, [activeCategoryId, selectedSkillId, reducedMotion]);

    const handleSelectCategory = (categoryId: SkillCategoryId) => {
      if (categoryId === activeCategoryId) return;
      setActiveCategoryId(categoryId);
      setSelectedSkillId(null);
      setHoveredSkillId(null);
    };

    const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const count = SKILL_CORE_CATEGORIES.length;
      let nextIdx = -1;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIdx = (index + 1) % count;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIdx = (index - 1 + count) % count;
      } else if (e.key === 'Home') {
        nextIdx = 0;
      } else if (e.key === 'End') {
        nextIdx = count - 1;
      }

      if (nextIdx >= 0) {
        e.preventDefault();
        const nextCat = SKILL_CORE_CATEGORIES[nextIdx];
        if (nextCat) {
          handleSelectCategory(nextCat.id);
          tabRefs.current[nextIdx]?.focus();
        }
      }
    };

    const fallbackView = (
      <DeveloperCoreFallback
        category={activeCategory}
        selectedSkillId={selectedSkillId}
        hoveredSkillId={hoveredSkillId}
        isDark={isDark}
        onSelectSkill={setSelectedSkillId}
        onHoverSkill={setHoveredSkillId}
      />
    );

    return (
      <section
        id="skills"
        ref={setRefs}
        aria-labelledby={headingId}
        className="fullpage-screen skills-core-section"
        data-dark={isDark ? 'true' : 'false'}
      >
        <div className="skills-core-backdrop" aria-hidden="true" />

        <div className="skills-core-layout">
          {/* LEFT COLUMN: Editorial Typography, Minimal Category Nav & Active Tech Readout */}
          <div className="skills-core-editorial">
            <header className="skills-core-header">
              <p className="skills-core-eyebrow" data-core-reveal="">
                {SKILLS_CORE_COPY.eyebrow}
              </p>
              <h2 id={headingId} className="skills-core-heading" data-core-reveal="">
                {SKILLS_CORE_COPY.heading}
              </h2>
              <p className="skills-core-subtitle" data-core-reveal="">
                {SKILLS_CORE_COPY.subtitle}
              </p>
            </header>

            {/* Minimal Category Navigation with Animated Underline Indicator */}
            <nav
              className="skills-core-nav"
              aria-label="Technology categories"
              data-core-reveal=""
            >
              <ul className="skills-core-tablist" role="tablist">
                {SKILL_CORE_CATEGORIES.map((cat, idx) => {
                  const selected = cat.id === activeCategoryId;
                  return (
                    <li
                      key={cat.id}
                      className={selected ? 'skills-core-tab-item is-active' : 'skills-core-tab-item'}
                      role="presentation"
                    >
                      <button
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`core-tab-${cat.id}`}
                        aria-selected={selected}
                        aria-controls={panelId}
                        tabIndex={selected ? 0 : -1}
                        className="skills-core-tab-btn"
                        onClick={() => handleSelectCategory(cat.id)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      >
                        {cat.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Selected Technology or Category Editorial Readout */}
            <div
              id={panelId}
              role="tabpanel"
              aria-labelledby={`core-tab-${activeCategory.id}`}
              aria-live="polite"
              className="skills-core-readout-wrap"
              data-core-reveal=""
            >
              <div ref={readoutRef} className="skills-core-readout">
                {selectedSkill ? (
                  <div className="skills-core-detail">
                    <div className="skills-core-detail-head">
                      <span className="skills-core-detail-emblem" aria-hidden="true">
                        <TechLogo logo={selectedSkill.logo} size={30} />
                      </span>
                      <div>
                        <p className="skills-core-detail-role">{selectedSkill.role}</p>
                        <h3 className="skills-core-detail-name">{selectedSkill.name}</h3>
                      </div>
                    </div>
                    <p className="skills-core-detail-desc">{selectedSkill.summary}</p>
                    <button
                      type="button"
                      className="skills-core-reset-link"
                      onClick={() => setSelectedSkillId(null)}
                    >
                      Return to {activeCategory.label} orbit
                    </button>
                  </div>
                ) : (
                  <div className="skills-core-detail">
                    <p className="skills-core-detail-role">{activeCategory.label}</p>
                    <h3 className="skills-core-detail-name">{activeCategory.headline}</h3>
                    <p className="skills-core-detail-desc">{activeCategory.description}</p>
                  </div>
                )}

                {/* Accessible Minimal Technology Selector Line (No Rectangular Cards) */}
                <div
                  className="skills-core-tech-index"
                  role="group"
                  aria-label={`${activeCategory.label} technologies`}
                >
                  {activeCategory.skills.map((skill) => {
                    const isFocused = selectedSkillId === skill.id;
                    const isHover = hoveredSkillId === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        className="skills-core-tech-link"
                        data-active={isFocused ? 'true' : 'false'}
                        data-hovered={isHover ? 'true' : 'false'}
                        aria-pressed={isFocused}
                        onMouseEnter={() => setHoveredSkillId(skill.id)}
                        onMouseLeave={() => setHoveredSkillId(null)}
                        onClick={() =>
                          setSelectedSkillId(isFocused ? null : skill.id)
                        }
                      >
                        <span className="skills-core-tech-dot" aria-hidden="true" />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Real-Time 3D Technology Sculpture */}
          <div className="skills-core-stage">
            <div className="skills-core-aura" aria-hidden="true" />
            <div className="skills-core-canvas-wrap">
              {webglSupported ? (
                <CanvasErrorBoundary fallback={fallbackView}>
                  <DeveloperCoreScene
                    category={activeCategory}
                    selectedSkillId={selectedSkillId}
                    hoveredSkillId={hoveredSkillId}
                    isDark={isDark}
                    isActive={isActive}
                    reducedMotion={reducedMotion}
                    onSelectSkill={setSelectedSkillId}
                    onHoverSkill={setHoveredSkillId}
                  />
                </CanvasErrorBoundary>
              ) : (
                fallbackView
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
