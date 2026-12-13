import React from 'react';
import { Award, Building2, CheckCircle2, AlertTriangle, AlertCircle, ShieldCheck } from 'lucide-react';

/**
 * TestResultReportTemplate — Printable A4 HTML/CSS template for Clinical Diagnostic Reports.
 *
 * Replaces backend OpenPDF rendering so the same verified database JSON can be
 * viewed, customized, printed, or saved as PDF directly in the browser for both Staff and Patients.
 */
export default function TestResultReportTemplate({ data }) {
  if (!data) return null;

  const results = Array.isArray(data.results) ? data.results : [];

  return (
    <div className="relative bg-white text-slate-900 font-sans w-full max-w-[210mm] mx-auto p-6 sm:p-8 leading-snug">
      {/* Subtle background watermark (print-safe light tint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 flex items-center justify-center opacity-[0.04] z-0 overflow-hidden"
      >
        <span className="text-5xl font-extrabold tracking-widest uppercase -rotate-45 text-slate-800 whitespace-nowrap">
          VERIFIED DIAGNOSTIC REPORT
        </span>
      </div>

      <div className="relative z-10 space-y-5">
        {/* =============================================================== */}
        {/* 1. HOSPITAL LETTERHEAD                                          */}
        {/* =============================================================== */}
        <header className="text-center border-b-[3px] border-[#184C78] pb-3.5">
          <div className="inline-flex items-center justify-center gap-2 text-[#184C78]">
            <Building2 className="w-6 h-6" />
            <h1 className="text-xl font-extrabold tracking-wide uppercase">
              {data.hospitalName || 'HOSPITAL DIAGNOSTIC LABORATORY'}
            </h1>
          </div>
          <p className="text-xs italic text-slate-700 mt-0.5">
            Department of Clinical Pathology &amp; Diagnostic Services
          </p>
          <p className="text-[10px] text-slate-500 mt-1">
            ISO 15189:2022 Certified • License No: MOH-LAB-2026-042 • 123 Healthcare Boulevard, Colombo 05 • Tel: +94 11 234 5678
          </p>
        </header>

        {/* =============================================================== */}
        {/* 2. PATIENT & ORDER METADATA GRID                                */}
        {/* =============================================================== */}
        <section className="border border-slate-300 rounded-lg overflow-hidden text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-50 border-b border-slate-200">
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Patient Name</div>
            <div className="p-2 font-bold text-slate-900 border-r border-slate-200">{data.patientName || '-'}</div>
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Report Number</div>
            <div className="p-2 font-bold font-mono text-slate-900">{data.reportNumber || '-'}</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 bg-white border-b border-slate-200">
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Patient ID</div>
            <div className="p-2 font-mono text-slate-800 border-r border-slate-200">{data.patientId || '-'}</div>
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Sample Code</div>
            <div className="p-2 font-bold font-mono text-slate-900">{data.testSampleCode || '-'}</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-50 border-b border-slate-200">
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Age / Gender</div>
            <div className="p-2 text-slate-800 border-r border-slate-200">
              {data.patientAge || '-'} / {data.patientGender || '-'}
            </div>
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Lab Slip Barcode</div>
            <div className="p-2 font-mono text-slate-800">{data.labSlipBarcode || '-'}</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 bg-white">
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Contact Number</div>
            <div className="p-2 font-mono text-slate-800 border-r border-slate-200">{data.patientContact || '-'}</div>
            <div className="p-2 font-bold text-slate-500 uppercase text-[10px] border-r border-slate-200">Referring Doctor</div>
            <div className="p-2 text-slate-800">{data.referringDoctor || 'Self / Walk-in'}</div>
          </div>
        </section>

        {/* =============================================================== */}
        {/* 3. INVESTIGATION BANNER                                         */}
        {/* =============================================================== */}
        <div className="bg-[#184C78] text-white px-3.5 py-2 rounded-md flex items-center justify-between text-xs">
          <div className="font-bold tracking-wide uppercase">
            Investigation: {data.testName || 'Diagnostic Test'} {data.testCode ? `(${data.testCode})` : ''}
          </div>
          <div className="text-[11px] uppercase tracking-wider opacity-90 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>Category: {data.testCategory || 'General'}</span>
          </div>
        </div>

        {/* =============================================================== */}
        {/* 4. PARAMETERS & RESULTS TABLE                                   */}
        {/* =============================================================== */}
        <section className="border border-slate-300 rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#E6EEF8] text-slate-800 font-bold uppercase text-[10px] tracking-wider border-b border-slate-300">
                <th className="py-2 px-3">Test Parameter</th>
                <th className="py-2 px-3">Observed Value</th>
                <th className="py-2 px-3">Unit</th>
                <th className="py-2 px-3">Reference Range</th>
                <th className="py-2 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {results.length > 0 ? (
                results.map((rv, index) => {
                  const isCrit = rv.isCritical || rv.flag === 'CRITICAL';
                  const isAbn = rv.isAbnormal || rv.flag === 'ABNORMAL';

                  const rowBg = isCrit
                    ? 'bg-rose-50'
                    : isAbn
                    ? 'bg-amber-50/60'
                    : index % 2 === 1
                    ? 'bg-slate-50/70'
                    : 'bg-white';

                  return (
                    <tr key={index} className={rowBg}>
                      <td className="py-2 px-3 font-medium text-slate-900">{rv.parameterName}</td>
                      <td
                        className={`py-2 px-3 font-mono ${
                          isCrit
                            ? 'font-extrabold text-rose-700'
                            : isAbn
                            ? 'font-bold text-amber-700'
                            : 'font-semibold text-slate-900'
                        }`}
                      >
                        {rv.value ?? '-'}
                      </td>
                      <td className="py-2 px-3 text-slate-600">{rv.unit || '-'}</td>
                      <td className="py-2 px-3 text-slate-700 font-mono text-[11px]">{rv.referenceRange || '-'}</td>
                      <td className="py-2 px-3 text-center">
                        {isCrit ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                            <AlertTriangle className="w-3 h-3" /> CRITICAL
                          </span>
                        ) : isAbn ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                            <AlertCircle className="w-3 h-3" /> ABNORMAL
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" /> NORMAL
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-400">
                    No test parameters recorded.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>

        {/* =============================================================== */}
        {/* 5. CLINICAL REMARKS (IF PRESENT)                                */}
        {/* =============================================================== */}
        {data.clinicalNotes && (
          <section className="bg-slate-50 border border-slate-300 border-l-4 border-l-[#184C78] rounded-md p-3 text-xs">
            <h3 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider mb-1">
              Clinical Remarks &amp; Interpretation
            </h3>
            <p className="text-slate-700 whitespace-pre-line">{data.clinicalNotes}</p>
          </section>
        )}

        {/* =============================================================== */}
        {/* 6. ELECTRONIC VERIFICATION SIGN-OFF FOOTER                      */}
        {/* =============================================================== */}
        <footer className="pt-3 border-t border-slate-300 grid grid-cols-1 sm:grid-cols-12 gap-4 text-[11px] items-start">
          <div className="sm:col-span-7 text-slate-500 space-y-1">
            <p className="font-bold text-slate-700 uppercase text-[10px] tracking-wider">
              Clinical Validation &amp; Authenticity Notice
            </p>
            <p>
              This diagnostic report has been clinically reviewed and electronically signed off by an accredited
              Senior Medical Laboratory Technologist. Results should be interpreted alongside clinical history.
            </p>
          </div>

          <div className="sm:col-span-5 bg-slate-50 border border-slate-300 rounded-md p-3 space-y-1">
            <p className="font-bold text-slate-700 uppercase text-[10px] tracking-wider">Authorized Verifier</p>
            <p className="font-bold text-slate-900 text-xs">{data.verifiedBy || 'Authorized Senior Tech'}</p>
            <p className="text-[10px] text-slate-500">Senior Medical Technologist</p>
            <p className="text-[10px] text-slate-600 pt-1">
              <strong>Verified At:</strong> {data.verifiedAt || data.reportDate || '-'}
            </p>
            <p className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" /> STATUS: CLINICALLY RELEASED
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
