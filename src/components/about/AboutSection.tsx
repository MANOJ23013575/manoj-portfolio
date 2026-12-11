import { forwardRef, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ABOUT_COPY } from '../../config/aboutConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { LiveWorkspace } from './LiveWorkspace';
import { EducationTimeline } from './EducationTimeline';
import { InterestCards } from './InterestCards';

interface AboutSectionProps {
  isDark: boolean;
  isActive: boolean;
  onOpenResume?: () => void;
}

export const AboutSection = forwardRef<HTMLElement, AboutSectionProps>(
  function AboutSection({ isDark, isActive }, forwardedRef) {
    const reducedMotion = useReducedMotion();
    const localRef = useRef<HTMLElement | null>(null);

    const setRefs = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    // Cinematic staggered reveal whenever navigating into the About screen
    useEffect(() => {
      const section = localRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        if (reducedMotion) {
          gsap.set(
            '.about-workspace-col, .about-intro-col > *, .timeline-header, [data-timeline-card], [data-interest-card]',
            { opacity: 1, y: 0, x: 0, scale: 1 }
          );
          return;
        }

        if (!isActive) return;

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.about-workspace-col',
          { opacity: 0, y: 26, scale: 0.975 },
          { opacity: 1, y: 0, scale: 1, duration: 0.72, clearProps: 'transform' },
          0.08
        )
          .fromTo(
            '.about-intro-col > *',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.62, stagger: 0.075 },
            0.14
          )
          .fromTo(
            '.timeline-header',
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5 },
            0.16
          )
          .fromTo(
            '[data-timeline-card]',
            { opacity: 0, x: 22 },
            { opacity: 1, x: 0, duration: 0.56, stagger: 0.09 },
            0.22
          )
          .fromTo(
            '[data-interest-card]',
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.52, stagger: 0.065 },
            0.28
          );
      }, section);

      return () => ctx.revert();
    }, [isActive, reducedMotion]);

    return (
      <section
        id="about"
        ref={setRefs}
        className="fullpage-screen about-section"
        aria-labelledby="about-section-heading"
        tabIndex={-1}
      >
        <div className="about-container">
          <div className="about-main-grid">
            {/* Left column: Interactive developer workspace */}
            <div className="about-workspace-col">
              <LiveWorkspace
                isDark={isDark}
                isActive={isActive}
                reducedMotion={reducedMotion}
              />
            </div>

            {/* Middle column: About Me introduction */}
            <div className="about-intro-col">
              <p className="about-eyebrow">{ABOUT_COPY.eyebrow}</p>
              <h2 id="about-section-heading" className="about-heading">
                {ABOUT_COPY.heading}
              </h2>

              <p className="about-lead-text">{ABOUT_COPY.leadParagraph}</p>

              <p className="about-accent-text">{ABOUT_COPY.accentParagraph}</p>
            </div>

            {/* Right column: Interactive education and experience timeline */}
            <EducationTimeline />
          </div>

          {/* Bottom horizontal row: Four compact interest items */}
          <InterestCards />
        </div>
      </section>
    );
  }
);
