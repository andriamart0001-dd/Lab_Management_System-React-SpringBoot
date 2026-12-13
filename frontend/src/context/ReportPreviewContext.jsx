import React, { createContext, useContext, useState, useCallback } from 'react';
import ReportPreviewModal from '../components/reports/ReportPreviewModal';
import reportService from '../services/reportService';
import { useToast } from './ToastContext';

const ReportPreviewContext = createContext(null);

/**
 * ReportPreviewProvider — Global React Context allowing any staff screen, patient portal,
 * or Admin analytics view to launch the A4 HTML/Print-PDF report modal cleanly without
 * duplicating modal state across pages.
 */
export const ReportPreviewProvider = ({ children }) => {
  const { showError } = useToast();

  const [modalState, setModalState] = useState({
    isOpen: false,
    reportType: 'TEST_RESULT', // 'TEST_RESULT' | 'ANALYTICS_AI'
    data: null,
    autoPrint: false
  });
  const [fetchingReport, setFetchingReport] = useState(false);

  const closeReportModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false, autoPrint: false }));
  }, []);

  /**
   * Fetches structured clinical report JSON by TestResult ID and opens the Test Result A4 template.
   */
  const openTestResultReport = useCallback(async (resultId, { autoPrint = false } = {}) => {
    if (!resultId) return;
    try {
      setFetchingReport(true);
      const reportDetails = await reportService.getReportDetailsByResultId(resultId);
      setModalState({
        isOpen: true,
        reportType: 'TEST_RESULT',
        data: reportDetails,
        autoPrint
      });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Could not load diagnostic report details.';
      showError(msg, 'Report Unavailable');
    } finally {
      setFetchingReport(false);
    }
  }, [showError]);

  /**
   * Opens the Test Result A4 template directly from pre-fetched report details JSON
   * (used by PatientReportPage without making another backend call).
   */
  const openTestResultFromData = useCallback((reportDetails, { autoPrint = false } = {}) => {
    if (!reportDetails) return;
    setModalState({
      isOpen: true,
      reportType: 'TEST_RESULT',
      data: reportDetails,
      autoPrint
    });
  }, []);

  /**
   * Opens the Admin AI Analytics A4 template (4 Recharts + Strategic Decisions + AI Tables).
   */
  const openAnalyticsReport = useCallback((aiBundle, { autoPrint = false } = {}) => {
    if (!aiBundle) return;
    setModalState({
      isOpen: true,
      reportType: 'ANALYTICS_AI',
      data: aiBundle,
      autoPrint
    });
  }, []);

  return (
    <ReportPreviewContext.Provider
      value={{
        openTestResultReport,
        openTestResultFromData,
        openAnalyticsReport,
        closeReportModal,
        fetchingReport
      }}
    >
      {children}
      <ReportPreviewModal
        isOpen={modalState.isOpen}
        reportType={modalState.reportType}
        data={modalState.data}
        autoPrint={modalState.autoPrint}
        onClose={closeReportModal}
      />
    </ReportPreviewContext.Provider>
  );
};

export const useReportPreview = () => {
  const context = useContext(ReportPreviewContext);
  if (!context) {
    throw new Error('useReportPreview must be used within a <ReportPreviewProvider>');
  }
  return context;
};

export default ReportPreviewContext;
