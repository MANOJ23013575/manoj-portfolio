import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_DATA, type NavSectionId } from '../config/heroConfig';
import { useTheme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Navbar } from './Navbar';
import { HangingLamp } from './HangingLamp';
import { InteractivePortrait } from './InteractivePortrait';
import { MagneticButton, MagneticLink } from './MagneticButton';
import { ResumeDialog } from './ResumeDialog';
import { AboutSection } from './about/AboutSection';
import { SkillsSection } from './skills/SkillsSection';
import { ProjectsSection } from './projects/ProjectsSection';
import { ContactSection } from './contact/ContactSection';

const BUILT_ORDER: readonly NavSectionId[] = ['home', 'about', 'skills', 'projects', 'contact'];
const BUILT_SET: ReadonlySet<NavSectionId> = new Set(BUILT_ORDER);

function SocialIcon({ id }: { id: string }) {
  switch (id) {
    case 'linkedin':
      return <Linkedin size={18} aria-hidden="true" />;
    case 'github':
      return <Github size={18} aria-hidden="true" />;
    default:
      return <Mail size={18} aria-hidden="true" />;
  }
}

export function HeroSection() {
  const { isDark, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);
  const heroRootRef = useRef<HTMLElement>(null);
  const leavesRef = useRef<HTMLDivElement>(null);

  const toastTimerRef = useRef<number>(0);
  const isAnimatingRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number>(0);
  const activeIndexRef = useRef(0);

  const activeIndex = Math.max(0, BUILT_ORDER.indexOf(activeSection));
  activeIndexRef.current = activeIndex;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(toastTimerRef.current);
      window.clearTimeout(wheelResetTimerRef.current);
    };
  }, []);

  const getSectionElements = useCallback((): HTMLElement[] => {
    const list: HTMLElement[] = [];
    if (homeRef.current) list.push(homeRef.current);
    if (aboutRef.current) list.push(aboutRef.current);
    if (skillsRef.current) list.push(skillsRef.current);
    if (projectsRef.current) list.push(projectsRef.current);
    if (contactRef.current) list.push(contactRef.current);
    return list;
  }, []);

  // Synchronize active nav underline, dots, and 01 / 05 counter with snap position
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const findClosestSectionId = (): NavSectionId => {
      const sections = getSectionElements();
      if (sections.length === 0) return 'home';
      const viewportMid = scroller.scrollTop + scroller.clientHeight * 0.48;
      let bestId: NavSectionId = 'home';
      let minDist = Infinity;

      sections.forEach((sec, idx) => {
        const top = sec.offsetTop;
        const bottom = top + sec.offsetHeight;
        const center = (top + bottom) * 0.5;
        const dist = Math.abs(viewportMid - center);
        if (dist < minDist) {
          minDist = dist;
          bestId = BUILT_ORDER[idx] ?? 'home';
        }
      });
      return bestId;
    };

    const syncNow = () => {
      if (isAnimatingRef.current) return;
      const closest = findClosestSectionId();
      setActiveSection(closest);
    };

    // Native Scroll Snap Events where supported, paired with rAF geometric sync fallback
    const onSnapChange = (ev: Event) => {
      const snapEvent = ev as Event & { snapTargetBlock?: Element | null };
      const targetId = snapEvent.snapTargetBlock?.id as NavSectionId | undefined;
      if (targetId && BUILT_SET.has(targetId)) {
        setActiveSection(targetId);
      } else {
        syncNow();
      }
    };

    let rafId = 0;
    let scrollEndTimer = 0;
    const onScroll = () => {
      if (isAnimatingRef.current) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          setActiveSection(findClosestSectionId());
        });
      }
      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(syncNow, 110);
    };

    const supportsSnapEvents = 'onscrollsnapchange' in HTMLElement.prototype;
    if (supportsSnapEvents) {
      scroller.addEventListener('scrollsnapchanging', onSnapChange);
      scroller.addEventListener('scrollsnapchange', onSnapChange);
    }
    scroller.addEventListener('scroll', onScroll, { passive: true });
    scroller.addEventListener('scrollend', syncNow);

    syncNow();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(scrollEndTimer);
      if (supportsSnapEvents) {
        scroller.removeEventListener('scrollsnapchanging', onSnapChange);
        scroller.removeEventListener('scrollsnapchange', onSnapChange);
      }
      scroller.removeEventListener('scroll', onScroll);
      scroller.removeEventListener('scrollend', syncNow);
    };
  }, [getSectionElements]);

  // Navigate smoothly (600-900ms) between full-page sections
  const navigateToIndex = useCallback(
    (targetIdx: number) => {
      const scroller = scrollerRef.current;
      const sections = getSectionElements();
      const clampedIdx = Math.max(0, Math.min(sections.length - 1, targetIdx));
      const targetEl = sections[clampedIdx];
      if (!scroller || !targetEl) return;

      const targetSectionId = BUILT_ORDER[clampedIdx];
      const targetTop = targetEl.offsetTop;

      if (Math.abs(scroller.scrollTop - targetTop) < 4) {
        setActiveSection(targetSectionId);
        return;
      }

      gsap.killTweensOf(scroller);
      setActiveSection(targetSectionId);

      if (reducedMotion) {
        scroller.scrollTop = targetTop;
        return;
      }

      isAnimatingRef.current = true;
      cooldownUntilRef.current = performance.now() + 860;
      scroller.style.scrollSnapType = 'none';

      gsap.to(scroller, {
        scrollTop: targetTop,
        duration: 0.76,
        ease: 'power3.inOut',
        onComplete: () => {
          scroller.style.scrollSnapType = '';
          isAnimatingRef.current = false;
        },
        onInterrupt: () => {
          scroller.style.scrollSnapType = '';
          isAnimatingRef.current = false;
        },
      });
    },
    [getSectionElements, reducedMotion]
  );

  // Deliberate desktop wheel + keyboard arrow full-screen navigation
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const desktopQuery = window.matchMedia('(min-width: 901px)');

    const canScrollInternally = (el: HTMLElement | undefined, dir: number): boolean => {
      if (!el) return false;
      if (el.scrollHeight <= el.clientHeight + 4) return false;
      if (dir > 0) {
        return el.scrollTop + el.clientHeight < el.scrollHeight - 4;
      }
      return el.scrollTop > 4;
    };

    const onWheel = (e: WheelEvent) => {
      if (!desktopQuery.matches) return;
      if (document.querySelector('dialog[open]')) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const currentEl = getSectionElements()[activeIndexRef.current];
      if (canScrollInternally(currentEl, dir)) return;

      e.preventDefault();

      const now = performance.now();
      if (isAnimatingRef.current || now < cooldownUntilRef.current) {
        return;
      }

      wheelAccumRef.current += e.deltaY;
      window.clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 160);

      if (Math.abs(wheelAccumRef.current) < 22) return;
      wheelAccumRef.current = 0;

      const nextIdx = activeIndexRef.current + dir;
      if (nextIdx >= 0 && nextIdx < BUILT_ORDER.length) {
        navigateToIndex(nextIdx);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (document.querySelector('dialog[open]')) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable ||
          target.classList.contains('lamp-rope-handle'))
      ) {
        return;
      }

      const currentIdx = activeIndexRef.current;
      const currentEl = getSectionElements()[currentIdx];

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (!canScrollInternally(currentEl, 1) && currentIdx < BUILT_ORDER.length - 1) {
          e.preventDefault();
          navigateToIndex(currentIdx + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (!canScrollInternally(currentEl, -1) && currentIdx > 0) {
          e.preventDefault();
          navigateToIndex(currentIdx - 1);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateToIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateToIndex(BUILT_ORDER.length - 1);
      }
    };

    scroller.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      scroller.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [getSectionElements, navigateToIndex]);

  // Hero entrance animations & gentle botanical leaf sway
  useEffect(() => {
    const root = heroRootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-hero-stagger]', { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.lamp-anchor',
        { opacity: 0, y: -24 },
        { opacity: 1, y: 0, duration: 0.85 },
        0
      )
        .fromTo(
          '.hero-header',
          { opacity: 0, y: -14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.1
        )
        .fromTo(
          '.orange-circle-layer',
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 0.95 },
          0.08
        )
        .fromTo(
          '.leaves-layer',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.95 },
          0.16
        )
        .fromTo(
          '.portrait-layer',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.95 },
          0.2
        )
        .fromTo(
          '[data-hero-stagger]',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.085 },
          0.22
        );

      if (leavesRef.current) {
        gsap.to(leavesRef.current, {
          rotation: 1.35,
          x: 5,
          y: -4,
          duration: 4.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectSection = useCallback(
    (section: NavSectionId) => {
      const builtIdx = BUILT_ORDER.indexOf(section);
      if (builtIdx !== -1) {
        navigateToIndex(builtIdx);
        return;
      }
      const label = section.charAt(0).toUpperCase() + section.slice(1);
      showToast(`${label} section will be built next — currently showcasing Home, About, Skills & Projects.`);
    },
    [navigateToIndex, showToast]
  );

  return (
    <div className="portfolio-app-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Subtle organic paper texture across all full-page screens */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Persistent Global Navigation accessible across all full-page screens */}
      <Navbar
        activeSection={activeSection}
        scrolledPastHero={activeSection !== 'home'}
        onSelectSection={handleSelectSection}
      />

      {/* Full-Page Scroll Container with CSS Scroll Snap & deliberate wheel/key transitions */}
      <div
        ref={scrollerRef}
        className="fullpage-scroller"
        tabIndex={-1}
        role="region"
        aria-label="Full-page portfolio screens"
      >
        {/* SCREEN 1: Preserved Full-Screen Homepage */}
        <section
          id="home"
          ref={(el) => {
            homeRef.current = el;
            heroRootRef.current = el;
          }}
          className="fullpage-screen hero-shell"
          aria-labelledby="hero-name-heading"
          tabIndex={-1}
        >
          {/* Warm Edison bulb ambient room lighting in dark mode */}
          <div className="ambient-room-light" aria-hidden="true" />
          <div className="ambient-room-vignette" aria-hidden="true" />

          {/* Stationary Wooden Hanging Lamp + Interactive Draggable Switch Rope */}
          <HangingLamp isDark={isDark} onToggleTheme={toggleTheme} />

          {/* Right Visual Stage: Orange Circle + Botanical Leaves + Interactive Portrait */}
          <div className="visual-stage">
            <div className="orange-circle-layer" aria-hidden="true">
              <img
                src="/assets/orange-circle.png"
                alt=""
                className="orange-circle-img"
                draggable={false}
              />
            </div>

            <div ref={leavesRef} className="leaves-layer" aria-hidden="true">
              <img
                src="/assets/botanical-leaves.png"
                alt=""
                className="leaves-img"
                draggable={false}
              />
            </div>

            <div className="portrait-layer">
              <InteractivePortrait />
            </div>
          </div>

          {/* Left Hero Copy & Actions */}
          <main id="main-content" className="hero-main">
            <div className="hero-copy-block">
              <div className="status-pill" data-hero-stagger="">
                <span className="status-dot" aria-hidden="true" />
                <span>{HERO_DATA.status}</span>
              </div>

              <h1 id="hero-name-heading" className="hero-name" tabIndex={-1} data-hero-stagger="">
                {HERO_DATA.firstName}{' '}
                <span className="hero-name-accent">{HERO_DATA.lastInitial}</span>
              </h1>

              <div className="hero-role-row" data-hero-stagger="">
                <h2 className="hero-title">{HERO_DATA.title}</h2>
                <span className="hero-role-sep" aria-hidden="true">
                  /
                </span>
                <p className="hero-subtitle">{HERO_DATA.subtitle}</p>
              </div>

              <p className="hero-description" data-hero-stagger="">
                {HERO_DATA.description}
              </p>

              <div className="hero-actions" data-hero-stagger="">
                <MagneticButton
                  className="btn-primary"
                  onClick={() => handleSelectSection('projects')}
                >
                  <span>{HERO_DATA.primaryCta}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  className="btn-secondary"
                  onClick={() => setResumeOpen(true)}
                >
                  <FileText size={16} aria-hidden="true" />
                  <span>{HERO_DATA.secondaryCta}</span>
                </MagneticButton>

                <a
                  href={HERO_DATA.resumeUrl}
                  download={HERO_DATA.resumeFileName}
                  className="btn-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>{HERO_DATA.downloadCta}</span>
                </a>

                <div className="hero-socials" aria-label="Social links">
                  {HERO_DATA.socials.map((social) => (
                    <MagneticLink
                      key={social.id}
                      href={social.href}
                      target={social.id === 'email' ? undefined : '_blank'}
                      rel={social.id === 'email' ? undefined : 'noreferrer noopener'}
                      className="social-icon-btn"
                      ariaLabel={social.label}
                    >
                      <SocialIcon id={social.id} />
                    </MagneticLink>
                  ))}
                </div>
              </div>

              <dl className="hero-metrics" data-hero-stagger="">
                {HERO_DATA.metrics.map((metric) => (
                  <div key={metric.label} className="metric-item">
                    <dt className="metric-label" style={{ order: 2 }}>
                      {metric.label}
                    </dt>
                    <dd className="metric-value" style={{ margin: 0, order: 1 }}>
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </main>
        </section>

        {/* SCREEN 2: Dedicated Full-Screen About Me Section */}
        <AboutSection
          ref={aboutRef}
          isDark={isDark}
          isActive={activeSection === 'about'}
          onOpenResume={() => setResumeOpen(true)}
        />

        {/* SCREEN 3: Dedicated Full-Screen Skills Section (The Developer's Workshop) */}
        <SkillsSection
          ref={skillsRef}
          isDark={isDark}
          isActive={activeSection === 'skills'}
        />

        {/* SCREEN 4: Dedicated Full-Screen Projects Section (Exhibition Gallery) */}
        <ProjectsSection
          ref={projectsRef}
          isDark={isDark}
          isActive={activeSection === 'projects'}
        />

        {/* SCREEN 5: Dedicated Full-Screen Contact Section */}
        <ContactSection
          ref={contactRef}
          isDark={isDark}
          isActive={activeSection === 'contact'}
        />
      </div>

      {toastMessage && (
        <div role="status" aria-live="polite" className="hero-toast">
          {toastMessage}
        </div>
      )}

      <ResumeDialog open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Centralized polite live region for theme feedback */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {isDark ? 'Dark mode enabled with warm Edison lamp lighting.' : 'Light mode enabled.'}
      </div>
    </div>
  );
}
