import {
  lazy,
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Code2, ExternalLink, Play, X } from 'lucide-react';
import type { ProjectCaseStudyData } from '../../config/projectsConfig';
import { ProjectArchitectureSvg } from './ProjectArchitectureSvg';
import { ProjectTechLogo } from './ProjectTechLogos';

const LazySmartEGateShowcase = lazy(() =>
  import('./SmartEGateShowcase').then((m) => ({ default: m.SmartEGateShowcase }))
);

const LazyYourRoommateShowcase = lazy(() =>
  import('./YourRoommateShowcase').then((m) => ({
    default: m.YourRoommateShowcase,
  }))
);

interface ProjectCaseStudyProps {
  project: ProjectCaseStudyData;
  isDark: boolean;
  onClose: () => void;
}

type DocIndex = 0 | 1 | 2 | 3;

function isValidExternalUrl(url?: string): url is string {
  return Boolean(url && (url.startsWith('https://') || url.startsWith('http://')));
}

export function ProjectCaseStudy({
  project,
  isDark,
  onClose,
}: ProjectCaseStudyProps) {
  const [activeDoc, setActiveDoc] = useState<DocIndex>(0);
  const [mountDemo, setMountDemo] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    closeBtnRef.current?.focus();
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const docTabs =
    project.id === 'smart-egate'
      ? [
          { idx: 0 as const, num: '01', label: 'Project Overview' },
          { idx: 1 as const, num: '02', label: 'System Architecture' },
          { idx: 2 as const, num: '03', label: 'Technologies' },
          { idx: 3 as const, num: '04', label: 'Project Demonstration' },
        ]
      : [
          { idx: 0 as const, num: '01', label: 'Project Overview' },
          { idx: 1 as const, num: '02', label: 'Application Interface' },
          { idx: 2 as const, num: '03', label: 'System Architecture' },
          { idx: 3 as const, num: '04', label: 'Technologies & Features' },
        ];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveDoc(((idx + 1) % 4) as DocIndex);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveDoc(((idx + 3) % 4) as DocIndex);
    }
  };

  return (
    <div
      className="case-study-backdrop"
      data-dark={isDark ? 'true' : 'false'}
      data-tone={project.folderTone}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="case-study-folio">
        {/* Folio Top Header */}
        <header className="case-study-header">
          <div className="case-study-title-group">
            <span className="case-study-kicker">
              FILE {project.fileNumber} · {project.category}
            </span>
            <h2 id={titleId} className="case-study-title">
              {project.name}
            </h2>
            <p className="case-study-lead">{project.description}</p>
          </div>

          <div className="case-study-header-actions">
            {isValidExternalUrl(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="case-study-ext-link"
              >
                <span>Live Site</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {isValidExternalUrl(project.sourceUrl) && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="case-study-ext-link"
              >
                <Code2 size={13} aria-hidden="true" />
                <span>Source</span>
              </a>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="case-study-close-btn"
              onClick={onClose}
              aria-label="Close project file"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Document Index Tabs */}
        <nav className="case-study-doc-tabs" role="tablist" aria-label="Project documents">
          {docTabs.map((tab) => {
            const selected = activeDoc === tab.idx;
            return (
              <button
                key={tab.num}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className="case-study-doc-tab"
                data-active={selected ? 'true' : 'false'}
                onClick={() => setActiveDoc(tab.idx)}
                onKeyDown={(e) => handleTabKeyDown(e, tab.idx)}
              >
                <span className="doc-tab-num">{tab.num}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Physical Paper Document Sheet */}
        <div className="case-study-sheet" role="tabpanel">
          {/* Document 01: Project Overview (Both Projects) */}
          {activeDoc === 0 && (
            <div className="doc-sheet-grid">
              <div className="doc-block">
                <p className="doc-kicker">PROBLEM</p>
                <p className="doc-body">{project.overview.problem}</p>
              </div>
              <div className="doc-block">
                <p className="doc-kicker">PROPOSED SOLUTION</p>
                <p className="doc-body">{project.overview.solution}</p>
              </div>
              <div className="doc-block">
                <p className="doc-kicker">PURPOSE</p>
                <p className="doc-body">{project.overview.purpose}</p>
              </div>
              <div className="doc-block">
                <p className="doc-kicker">MY CONTRIBUTION</p>
                <p className="doc-body">{project.overview.contribution}</p>
              </div>
            </div>
          )}

          {/* Smart E-Gate Document 02 OR yourRoommate Document 03: System Architecture */}
          {((project.id === 'smart-egate' && activeDoc === 1) ||
            (project.id === 'your-roommate' && activeDoc === 2)) && (
            <div className="doc-architecture-wrap">
              <p className="doc-kicker">SYSTEM ARCHITECTURE</p>
              <ProjectArchitectureSvg projectId={project.id} />
            </div>
          )}

          {/* Smart E-Gate Document 03 OR yourRoommate Document 04: Technologies & Features */}
          {((project.id === 'smart-egate' && activeDoc === 2) ||
            (project.id === 'your-roommate' && activeDoc === 3)) && (
            <div className="doc-tech-wrap">
              <p className="doc-kicker">
                {project.id === 'smart-egate'
                  ? 'VERIFIED TECHNOLOGIES'
                  : 'TECHNOLOGIES & FEATURES'}
              </p>
              <ul className="doc-tech-list">
                {project.technologies.map((tech) => (
                  <li key={tech.name} className="doc-tech-row">
                    <span className="doc-tech-icon" aria-hidden="true">
                      {tech.logo ? (
                        <ProjectTechLogo logo={tech.logo} size={22} />
                      ) : (
                        <span className="doc-tech-bullet" />
                      )}
                    </span>
                    <div>
                      <h3 className="doc-tech-name">{tech.name}</h3>
                      <p className="doc-tech-detail">{tech.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Smart E-Gate Document 04: Optional Lazy-Loaded Demonstration */}
          {project.id === 'smart-egate' && activeDoc === 3 && (
            <div className="doc-demo-wrap">
              {!mountDemo ? (
                <div className="doc-demo-prompt">
                  <p className="doc-kicker">INTERACTIVE SIMULATION</p>
                  <p className="doc-body">
                    Load the local Smart E-Gate hardware simulation to inspect optical frame
                    scanning, verification signaling, and motorized gate actuation.
                  </p>
                  <button
                    type="button"
                    className="doc-demo-launch-btn"
                    onClick={() => setMountDemo(true)}
                  >
                    <Play size={14} aria-hidden="true" />
                    <span>Launch Gate Demonstration</span>
                  </button>
                </div>
              ) : (
                <Suspense
                  fallback={
                    <p className="doc-loading-note">Loading Smart E-Gate simulation...</p>
                  }
                >
                  <div className="doc-embedded-showcase">
                    <LazySmartEGateShowcase isDark={isDark} />
                  </div>
                </Suspense>
              )}
            </div>
          )}

          {/* yourRoommate Document 02: Lazy-Loaded Application Interface */}
          {project.id === 'your-roommate' && activeDoc === 1 && (
            <div className="doc-demo-wrap">
              <Suspense
                fallback={
                  <p className="doc-loading-note">Loading application interface...</p>
                }
              >
                <div className="doc-embedded-showcase">
                  <LazyYourRoommateShowcase isDark={isDark} />
                </div>
              </Suspense>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
