import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import type { ProjectCaseStudyData } from '../../config/projectsConfig';

interface ProjectFolderProps {
  project: ProjectCaseStudyData;
  isOpening: boolean;
  isActive: boolean;
  reducedMotion: boolean;
  onOpen: (project: ProjectCaseStudyData) => void;
}

export function ProjectFolder({
  project,
  isOpening,
  isActive,
  reducedMotion,
  onOpen,
}: ProjectFolderProps) {
  const folderRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !isActive || e.pointerType !== 'mouse') return;
    const el = folderRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--f-ry', `${(nx * 6).toFixed(2)}deg`);
      el.style.setProperty('--f-rx', `${(-ny * 5).toFixed(2)}deg`);
    });
  };

  const handlePointerLeave = () => {
    const el = folderRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--f-ry', '0deg');
    el.style.setProperty('--f-rx', '0deg');
  };

  return (
    <button
      ref={folderRef}
      type="button"
      className="dossier-folder-btn"
      data-tone={project.folderTone}
      data-opening={isOpening ? 'true' : 'false'}
      aria-label={`Open project file ${project.fileNumber}: ${project.name}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => onOpen(project)}
    >
      <div className="dossier-shadow" aria-hidden="true" />

      {/* Back Cover + Index Tab */}
      <div className="dossier-back" aria-hidden="true">
        <span className="dossier-tab">FILE {project.fileNumber}</span>
      </div>

      {/* Exposed Engineering Documents Peeking Out */}
      <div className="dossier-sheets" aria-hidden="true">
        <div className="dossier-sheet dossier-sheet--rear">
          <div className="sheet-mini-lines">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="dossier-sheet dossier-sheet--front">
          <div className="sheet-mini-header">
            <span>DOC 01</span>
            <span>{project.fileNumber === '01' ? 'CV · IOT' : 'REACT · FIREBASE'}</span>
          </div>
          {project.id === 'smart-egate' ? (
            <div className="sheet-mini-schematic">
              <span className="mini-node" />
              <span className="mini-link" />
              <span className="mini-node" />
              <span className="mini-link" />
              <span className="mini-node" />
            </div>
          ) : (
            <div className="sheet-mini-ui">
              <span className="mini-ui-bar" />
              <div className="mini-ui-cols">
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        {/* Realistic Brushed-Silver Paper Clip */}
        <svg
          className="dossier-paperclip"
          width="24"
          height="52"
          viewBox="0 0 24 52"
        >
          <path
            d="M 8 14 L 8 40 A 4 4 0 0 0 16 40 L 16 10 A 6 6 0 0 0 4 10 L 4 38"
            fill="none"
            stroke="#B8B9B2"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Folded Front Cover with Textured Paper & Embossed Label */}
      <div className="dossier-front">
        <div className="dossier-paper-grain" aria-hidden="true" />
        <div className="dossier-fold-edge" aria-hidden="true" />

        <div className="dossier-label-plate">
          <span className="dossier-label-num">{project.fileNumber}</span>
          <span className="dossier-label-cat">{project.category}</span>
          <h3 className="dossier-label-title">{project.name}</h3>
          <p className="dossier-label-desc">{project.description}</p>
        </div>
      </div>
    </button>
  );
}
