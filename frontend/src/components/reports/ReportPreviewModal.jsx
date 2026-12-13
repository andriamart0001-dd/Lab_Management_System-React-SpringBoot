import React, { useEffect } from 'react';
import { Printer, X, FileText, Sparkles } from 'lucide-react';
import TestResultReportTemplate from './templates/TestResultReportTemplate';
import ExecutiveAiReportTemplate from './templates/ExecutiveAiReportTemplate';

/**
 * ReportPreviewModal — Shared A4 print & Save-as-PDF preview shell for BOTH
 * Clinical Test Result Reports and Admin AI Analytics Reports.
 *
 * Designed for extensibility: adding new frontend report templates only requires
 * registering another template component in the switch below.
 */
export default function ReportPreviewModal({ isOpen, reportType, data, autoPrint, onClose }) {
  // Optional auto-print trigger when user clicks a direct "Download / Print PDF" button
  useEffect(() => {
    if (!isOpen || !autoPrint || !data) return;

    const timer = setTimeout(() => {
      window.print();
    }, 300);

    return () => clearTimeout(timer);
  }, [isOpen, autoPrint, data]);

  if (!isOpen || !data) {
    return null;
  }

  const isAnalytics = reportType === 'ANALYTICS_AI';

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex flex-col overflow-hidden">
      {/* Print-only CSS mounted ONLY while this modal is open so Dual Slips printing is unaffected */}
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 8mm;
          }
          body * {
            visibility: hidden !important;
          }
          #printable-report-sheet,
          #printable-report-sheet * {
            visibility: visible !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          #printable-report-sheet {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Top Sticky Action Bar (hidden during print/PDF export) */}
      <div className="no-print bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-slate-700 shrink-0">
        <div className="flex items-center gap-2.5">
          {isAnalytics ? (
            <Sparkles className="w-5 h-5 text-amber-300" />
          ) : (
            <FileText className="w-5 h-5 text-sky-400" />
          )}
          <div>
            <h2 className="text-sm font-bold tracking-tight">
              {isAnalytics ? 'AI Operational Intelligence Report Preview' : 'Official Clinical Diagnostic Report Preview'}
            </h2>
            <p className="text-[11px] text-slate-400">
              Click <strong>Save as PDF / Print</strong> and select &ldquo;Save as PDF&rdquo; as destination
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Save as PDF / Print</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Scrollable A4 Preview Workspace */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-200/90">
        <div
          id="printable-report-sheet"
          className="bg-white shadow-2xl rounded-lg overflow-hidden max-w-[210mm] mx-auto"
        >
          {isAnalytics ? (
            <ExecutiveAiReportTemplate bundle={data} />
          ) : (
            <TestResultReportTemplate data={data} />
          )}
        </div>
      </div>
    </div>
  );
}
