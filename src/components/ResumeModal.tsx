import { Download, Printer, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RESUME } from '../data/resumeData';
import { PAGE_H, PAGE_W, ResumeSheet } from './ResumeSheet';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const RESUME_PDF_URL = '/Polishetty_Phani_Sri_Resume.pdf';
const SHEET_GAP = 32; // matches gap-8 between pages

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  // Scale the fixed-size A4 pages down to fit narrow screens
  useLayoutEffect(() => {
    if (!open || !frameRef.current) return;
    const el = frameRef.current;
    const measure = () => setScale(Math.min(1, el.clientWidth / PAGE_W));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  if (!open) return null;

  const sheetHeight = PAGE_H * 2 + SHEET_GAP;

  return (
    <div
      data-surface="cream"
      className="resume-modal fixed inset-0 z-50 flex flex-col bg-[#2A1C15]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      data-lenis-prevent
    >
      {/* Toolbar */}
      <div
        className="no-print shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#2A1C15] text-[#F6EEDF] border-b border-[#F6EEDF]/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={RESUME.photo}
            alt=""
            className="w-9 h-9 rounded-full object-cover border-2 border-[#E9AA1B] shrink-0"
          />
          <div className="min-w-0">
            <h2 id="resume-modal-title" className="font-display text-base font-bold truncate">
              Résumé — {RESUME.name}
            </h2>
            <p className="text-[11px] text-[#F6EEDF]/60 font-mono">2 pages · A4</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={RESUME_PDF_URL}
            download
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#E9AA1B] text-[#2A1C15] rounded-full hover:bg-[#f2bb3a] transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Download PDF
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#F6EEDF]/30 rounded-full hover:bg-[#F6EEDF] hover:text-[#2A1C15] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            className="p-2 rounded-full hover:bg-[#F6EEDF]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable page viewer */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-6 py-6 md:py-10">
        <div
          ref={frameRef}
          className="mx-auto w-full"
          style={{ maxWidth: PAGE_W }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="resume-scale-box" style={{ height: sheetHeight * scale }}>
            <div
              className="resume-scale origin-top-left [&_.resume-page]:shadow-[0_24px_70px_rgba(0,0,0,0.35)] [&_.resume-page]:rounded-[6px]"
              style={{ width: PAGE_W, transform: `scale(${scale})` }}
            >
              <ResumeSheet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
