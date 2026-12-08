import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
  filePath: string;
  downloadFileName: string;
  ownerName: string;
}

const MIN_ZOOM = 75;
const MAX_ZOOM = 175;
const ZOOM_STEP = 25;

export function ResumeViewer({
  isOpen,
  onClose,
  filePath,
  downloadFileName,
  ownerName,
}: ResumeViewerProps) {
  const [zoom, setZoom] = useState(100);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleZoomOut = () => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP));
  const handleZoomIn = () => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP));
  const handleResetZoom = () => setZoom(100);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-heading"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            className="resume-modal-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.985 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          >
            <div className="resume-modal-header">
              <div className="resume-modal-title-group">
                <h3 id="resume-modal-heading" className="resume-modal-title">
                  {ownerName} — Resume
                </h3>
                <span className="resume-modal-subtitle">{downloadFileName}</span>
              </div>

              <div className="resume-modal-controls">
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <ZoomOut size={15} />
                </button>
                <span className="resume-zoom-readout" aria-live="polite">
                  {zoom}%
                </span>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <ZoomIn size={15} />
                </button>
                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={handleResetZoom}
                  disabled={zoom === 100}
                  aria-label="Reset zoom"
                  title="Reset zoom"
                >
                  <RotateCcw size={14} />
                </button>

                <a
                  href={filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-icon-btn"
                  aria-label="Open PDF in new tab"
                  title="Open PDF in new tab"
                >
                  <ExternalLink size={14} />
                </a>

                <a
                  href={filePath}
                  download={downloadFileName}
                  className="modal-icon-btn"
                  aria-label="Download resume PDF"
                  title="Download PDF"
                >
                  <Download size={14} />
                </a>

                <button
                  type="button"
                  className="modal-icon-btn"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="resume-modal-viewport">
              <div
                className="resume-pdf-frame-wrap"
                style={{ width: `${zoom}%`, minWidth: '100%' }}
              >
                <iframe
                  src={`${filePath}#view=FitH`}
                  title={`${ownerName} Resume PDF`}
                  className="resume-pdf-frame"
                />
              </div>
            </div>

            <div className="resume-mobile-fallback">
              <span>Having trouble scrolling on mobile?</span>
              <a
                href={filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Open PDF
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
