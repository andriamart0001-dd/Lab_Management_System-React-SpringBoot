import api from './api';
import { API_URLS } from '../constants';

/**
 * DashboardService — Fetches real-time aggregated metrics and AI analytics bundles
 * for the Administrator Dashboard.
 */
export const dashboardService = {
  /**
   * Retrieves live operational statistics from MySQL.
   */
  getAdminStats: async () => {
    const response = await api.get(API_URLS.DASHBOARD_ADMIN_STATS);
    return response.data;
  },

  // Backwards-compatible alias for existing components
  getStats: async () => {
    const response = await api.get(API_URLS.DASHBOARD_ADMIN_STATS);
    return response.data;
  },

  /**
   * Retrieves laboratory analytics datasets for a specified date range.
   */
  getAnalyticsStats: async (startDate, endDate) => {
    const params = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    const response = await api.get(API_URLS.DASHBOARD_ANALYTICS, { params });
    return response.data;
  },

  /**
   * Requests aggregated database metrics paired with Google Gemini's structured
   * intelligence (scores, risk flags, strategic decisions, 7-day projections)
   * as JSON so the frontend can render visual Recharts & printable A4 PDF templates.
   *
   * @param {string} startDate - Start date in 'YYYY-MM-DD' format
   * @param {string} endDate   - End date in 'YYYY-MM-DD' format
   */
  generateAiAnalyticsReportData: async (startDate, endDate) => {
    try {
      const response = await api.post(API_URLS.DASHBOARD_AI_REPORT, { startDate, endDate });
      return response.data;
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Unable to generate AI Analytics report data.');
    }
  },
};

export default dashboardService;
