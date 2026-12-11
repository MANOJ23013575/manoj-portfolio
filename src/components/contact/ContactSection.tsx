import { forwardRef, useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import { CONTACT_COPY } from '../../config/contactConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CorrespondenceEnvelope } from './CorrespondenceEnvelope';
import { HangingIdCard } from './HangingIdCard';
import { M2VTeamPanel } from './M2VTeamPanel';

interface ContactSectionProps {
  isDark: boolean;
  isActive: boolean;
}

export const ContactSection = forwardRef<HTMLElement, ContactSectionProps>(
  function ContactSection({ isDark, isActive }, forwardedRef) {
    const reducedMotion = useReducedMotion();
    const localRef = useRef<HTMLElement | null>(null);
    const headingId = useId();

    const setRefs = (node: HTMLElement | null) => {
      localRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    useEffect(() => {
      const section = localRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        if (reducedMotion) {
          gsap.set('[data-studio-reveal]', { opacity: 1, y: 0 });
          return;
        }
        if (!isActive) return;

        gsap.fromTo(
          '[data-studio-reveal]',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, section);

      return () => ctx.revert();
    }, [isActive, reducedMotion]);

    return (
      <section
        id="contact"
        ref={setRefs}
        aria-labelledby={headingId}
        className="fullpage-screen contact-studio-section"
        data-dark={isDark ? 'true' : 'false'}
      >
        {/* Physical Environment Layers: Wall Texture, Window Sunlight, Botanical Shadow */}
        <div className="studio-wall-texture" aria-hidden="true" />
        <div className="studio-window-sunlight" aria-hidden="true" />
        <div className="studio-botanical-shadow" aria-hidden="true" />

        <div className="contact-studio-grid">
          {/* LEFT SIDE: Interactive Hanging Double ID Card */}
          <div className="contact-lanyard-column">
            <HangingIdCard isActive={isActive} reducedMotion={reducedMotion} />
          </div>

          {/* RIGHT SIDE: Introduction, M2V Branding & Private Correspondence Envelope */}
          <div className="contact-correspondence-column">
            <div className="contact-correspondence-inner">
              <header className="contact-studio-header" data-studio-reveal="">
                <p className="contact-section-kicker">{CONTACT_COPY.sectionLabel}</p>
                <h2 id={headingId} className="contact-studio-headline">
                  {CONTACT_COPY.headlineLine1}
                  <br />
                  <span className="contact-headline-italic">
                    {CONTACT_COPY.headlineAccent}
                  </span>
                </h2>
                <p className="contact-studio-desc">{CONTACT_COPY.description}</p>
              </header>

              <div data-studio-reveal="">
                <M2VTeamPanel />
              </div>

              {/* Correspondence Envelope + Desk Props (Marble Pen Holder, Fountain Pen, Dried Botanical) */}
              <div className="correspondence-desk-area" data-studio-reveal="">
                <CorrespondenceEnvelope />

                {/* Subtle Luxury Desk Artifacts (Non-obstructive) */}
                <div className="desk-stationary-props" aria-hidden="true">
                  {/* Dried Botanical Sprig */}
                  <svg
                    className="desk-botanical-sprig"
                    width="64"
                    height="92"
                    viewBox="0 0 64 92"
                  >
                    <path
                      d="M32 88 C30 62 28 38 34 10"
                      fill="none"
                      stroke="#8b7355"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <ellipse cx="23" cy="30" rx="6" ry="2.4" transform="rotate(-32 23 30)" fill="#b49a6c" opacity="0.72" />
                    <ellipse cx="40" cy="24" rx="5.5" ry="2.2" transform="rotate(28 40 24)" fill="#c8b391" opacity="0.7" />
                    <ellipse cx="21" cy="48" rx="6.5" ry="2.5" transform="rotate(-26 21 48)" fill="#9c8360" opacity="0.68" />
                    <ellipse cx="42" cy="44" rx="6" ry="2.3" transform="rotate(34 42 44)" fill="#b49a6c" opacity="0.65" />
                    <ellipse cx="24" cy="66" rx="5" ry="2" transform="rotate(-22 24 66)" fill="#8b7355" opacity="0.6" />
                  </svg>

                  {/* Dark-Green Marble Pen Holder + Fountain Pen */}
                  <div className="desk-pen-ensemble">
                    <div className="fountain-pen">
                      <div className="fountain-pen-nib" />
                      <div className="fountain-pen-collar" />
                      <div className="fountain-pen-barrel" />
                      <div className="fountain-pen-clip" />
                    </div>
                    <div className="marble-pen-holder" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Left Copyright Footer with Extending Hairline */}
        <footer className="contact-bottom-footer" data-studio-reveal="">
          <span className="contact-footer-copy">{CONTACT_COPY.footer}</span>
          <span className="contact-footer-rule" aria-hidden="true" />
        </footer>
      </section>
    );
  }
);
