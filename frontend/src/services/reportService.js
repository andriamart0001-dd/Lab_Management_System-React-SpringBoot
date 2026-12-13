import api from './api';
import { API_URLS } from '../constants';

/**
 * reportService — Client methods for interacting with clinical diagnostic report JSON endpoints.
 * Report rendering and PDF printing are handled dynamically on the frontend via ReportPreviewModal.
 */
export const reportService = {
  /**
   * Fetches structured diagnostic report JSON details by TestResult ID
   * for rendering inside TestResultReportTemplate.
   */
  getReportDetailsByResultId: async (resultId) => {
    const response = await api.get(`${API_URLS.REPORTS_BY_RESULT}/${resultId}/details`);
    return response.data;
  },

  /**
   * FR-7.4: Counter barcode lookup. Resolves reports matching Lab Slip,
   * Patient Slip, or Specimen Container Code.
   */
  lookupReportsByBarcode: async (barcode) => {
    const response = await api.get(`${API_URLS.REPORTS_BY_BARCODE}/${encodeURIComponent(barcode)}`);
    return response.data;
  },

  /**
   * Fetches recent approved reports for quick counter lookup.
   */
  getRecentReports: async () => {
    const response = await api.get(API_URLS.REPORTS_RECENT);
    return response.data;
  },
};

export default reportService;
