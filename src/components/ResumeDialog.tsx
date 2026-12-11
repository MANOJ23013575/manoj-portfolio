import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { HERO_DATA } from '../config/heroConfig';

interface ResumeDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDialog({ open, onClose }: ResumeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const scroller = document.querySelector<HTMLElement>('.fullpage-scroller');
    if (open) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
      if (scroller) scroller.style.overflowY = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
      if (scroller) scroller.style.overflowY = '';
    }

    return () => {
      document.body.style.overflow = '';
      if (scroller) scroller.style.overflowY = '';
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog resume-dialog--fullscreen"
      aria-labelledby="resume-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="resume-dialog-inner resume-dialog-inner--pdf">
        <div className="resume-dialog-header">
          <div>
            <p className="resume-dialog-eyebrow">Curriculum Vitae</p>
            <h2 id="resume-dialog-title" className="resume-dialog-title">
              {HERO_DATA.name} — {HERO_DATA.title}
            </h2>
          </div>

          <div className="resume-dialog-actions">
            <a
              href={HERO_DATA.resumeUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-secondary resume-action-link"
            >
              <ExternalLink size={15} aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={HERO_DATA.resumeUrl}
              download={HERO_DATA.resumeFileName}
              className="btn-primary resume-action-link"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="resume-dialog-close"
              onClick={onClose}
              aria-label="Close resume dialog"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="resume-pdf-frame-wrap">
          {open && (
            <iframe
              src={`${HERO_DATA.resumeUrl}#view=FitH`}
              title="Manoj K Resume PDF"
              className="resume-pdf-iframe"
            />
          )}
          <div className="resume-mobile-fallback">
            <p>
              If the embedded PDF preview does not display on your mobile browser, open or
              download the original document directly.
            </p>
            <div className="resume-mobile-fallback-actions">
              <a
                href={HERO_DATA.resumeUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-secondary resume-action-link"
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>Open PDF in New Tab</span>
              </a>
              <a
                href={HERO_DATA.resumeUrl}
                download={HERO_DATA.resumeFileName}
                className="btn-primary resume-action-link"
              >
                <Download size={15} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
