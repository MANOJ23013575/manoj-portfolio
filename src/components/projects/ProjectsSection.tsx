import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  PROJECT_FILES,
  PROJECTS_COPY,
  type ProjectCaseStudyData,
} from '../../config/projectsConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ProjectCaseStudy } from './ProjectCaseStudy';
import { ProjectFolder } from './ProjectFolder';

interface ProjectsSectionProps {
  isDark: boolean;
  isActive: boolean;
}

export const ProjectsSection = forwardRef<HTMLElement, ProjectsSectionProps>(
  function ProjectsSection({ isDark, isActive }, forwardedRef) {
    const reducedMotion = useReducedMotion();
    const localRef = useRef<HTMLElement | null>(null);
    const openTimerRef = useRef<number>(0);

    const [openingId, setOpeningId] = useState<string | null>(null);
    const [openedProject, setOpenedProject] =
      useState<ProjectCaseStudyData | null>(null);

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
      return () => window.clearTimeout(openTimerRef.current);
    }, []);

    useEffect(() => {
      const section = localRef.current;
      if (!section) return;

      const ctx = gsap.context(() => {
        if (reducedMotion) {
          gsap.set('[data-files-reveal]', { opacity: 1, y: 0 });
          return;
        }
        if (!isActive) return;

        gsap.fromTo(
          '[data-files-reveal]',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, section);

      return () => ctx.revert();
    }, [isActive, reducedMotion]);

    const handleOpenFolder = (project: ProjectCaseStudyData) => {
      window.clearTimeout(openTimerRef.current);
      if (reducedMotion) {
        setOpenedProject(project);
        return;
      }

      setOpeningId(project.id);
      openTimerRef.current = window.setTimeout(() => {
        setOpenedProject(project);
        setOpeningId(null);
      }, 280);
    };

    return (
      <section
        id="projects"
        ref={setRefs}
        aria-labelledby={headingId}
        className="fullpage-screen project-files-section"
        data-dark={isDark ? 'true' : 'false'}
      >
        <div className="project-files-atmosphere" aria-hidden="true" />
        <div className="project-files-grain" aria-hidden="true" />

        <div className="project-files-container">
          <header className="project-files-header" data-files-reveal="">
            <p className="project-files-eyebrow">{PROJECTS_COPY.eyebrow}</p>
            <h2 id={headingId} className="project-files-heading">
              {PROJECTS_COPY.heading}
            </h2>
            <p className="project-files-subtitle">{PROJECTS_COPY.subtitle}</p>
          </header>

          <div className="project-folders-stage" data-files-reveal="">
            {PROJECT_FILES.map((project) => (
              <ProjectFolder
                key={project.id}
                project={project}
                isOpening={openingId === project.id}
                isActive={isActive}
                reducedMotion={reducedMotion}
                onOpen={handleOpenFolder}
              />
            ))}
          </div>
        </div>

        {openedProject && (
          <ProjectCaseStudy
            project={openedProject}
            isDark={isDark}
            onClose={() => setOpenedProject(null)}
          />
        )}
      </section>
    );
  }
);
