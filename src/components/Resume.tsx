import { useEffect, useState } from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { EditorialReveal } from './MotionPrimitives';
import { ResumeViewer } from './ResumeViewer';

type ResumeStatus = 'checking' | 'available' | 'missing';

async function verifyPdfExists(url: string, signal: AbortSignal): Promise<boolean> {
  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal,
    });

    if (!response.ok) {
      return false;
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      return false;
    }

    const buffer = await response.arrayBuffer();
    if (buffer.byteLength < 5) {
      return false;
    }

    const headerBytes = new Uint8Array(buffer.slice(0, 5));
    const headerText = String.fromCharCode(...headerBytes);
    return headerText === '%PDF-';
  } catch {
    return false;
  }
}

export function Resume() {
  const [status, setStatus] = useState<ResumeStatus>('checking');
  const [viewerOpen, setViewerOpen] = useState(false);
  const { resume } = portfolioData;

  useEffect(() => {
    const controller = new AbortController();

    verifyPdfExists(resume.filePath, controller.signal).then((exists) => {
      if (!controller.signal.aborted) {
        setStatus(exists ? 'available' : 'missing');
      }
    });

    return () => controller.abort();
  }, [resume.filePath]);

  const isAvailable = status === 'available';

  return (
    <section id="resume" className="section" aria-labelledby="resume-heading">
      <div className="container section-layout">
        <EditorialReveal className="section-rail">
          <span className="section-index">Curriculum Vitae</span>
          <h2 id="resume-heading" className="section-heading">
            Resume
          </h2>
          <p className="section-kicker">Document Preview &amp; PDF</p>
        </EditorialReveal>

        <EditorialReveal>
          <div className="resume-card">
            <div
              className="resume-card-top"
              onClick={isAvailable ? () => setViewerOpen(true) : undefined}
              style={isAvailable ? { cursor: 'pointer' } : undefined}
            >
              <div className="resume-identity">
                <div className="resume-doc-icon" aria-hidden="true">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="resume-owner">{resume.ownerName}</h3>
                  <p className="resume-title">{resume.ownerTitle}</p>
                </div>
              </div>

              <span className={`resume-file-status ${isAvailable ? 'is-ready' : ''}`}>
                {status === 'checking' && 'Checking PDF...'}
                {status === 'available' && 'PDF Ready'}
                {status === 'missing' && 'Awaiting PDF'}
              </span>
            </div>

            {status === 'missing' && (
              <div className="resume-placeholder-banner" role="status">
                <p className="resume-placeholder-title">
                  Resume Document Not Yet Supplied
                </p>
                <p className="resume-placeholder-text">
                  Place your PDF resume at <code>{resume.expectedPublicPath}</code>. Once
                  added, the interactive PDF preview modal and{' '}
                  <code>{resume.downloadFileName}</code> download will activate
                  automatically without any component code changes.
                </p>
              </div>
            )}

            <div className="resume-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isAvailable}
                onClick={() => setViewerOpen(true)}
                aria-haspopup="dialog"
              >
                <Eye size={15} aria-hidden="true" />
                <span>View Resume</span>
              </button>

              {isAvailable ? (
                <a
                  href={resume.filePath}
                  download={resume.downloadFileName}
                  className="btn btn-secondary"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled
                  title={`Add ${resume.expectedPublicPath} to enable download`}
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              )}
            </div>
          </div>
        </EditorialReveal>
      </div>

      <ResumeViewer
        isOpen={viewerOpen && isAvailable}
        onClose={() => setViewerOpen(false)}
        filePath={resume.filePath}
        downloadFileName={resume.downloadFileName}
        ownerName={resume.ownerName}
      />
    </section>
  );
}
