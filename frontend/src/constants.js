// All API endpoint URLs used across the React app
// Reads from REACT_APP_API_BASE_URL (configured in Vercel or .env) or falls back to local backend
export const API_URLS = {
  BASE: process.env.REACT_APP_API_BASE_URL || 'https://8080-agrg65qsbffyfxma4x5zelgmiy.instabox.tech/api',

  // --- Catalog Module ---
  CATALOG_TESTS: '/catalog/tests',           // GET all active tests / POST create new test
  CATALOG_CONTAINERS: '/catalog/containers', // GET all active container types

  // --- Auth / User Management Module ---
  AUTH_LOGIN: '/auth/login',                 // POST login
  AUTH_USERS: '/auth/users',                 // GET all staff users
  AUTH_REGISTER: '/auth/register',           // POST create new staff account
  AUTH_CHANGE_PASSWORD: '/auth/change-password', // POST update current user password
  AUTH_REQUEST_PASSWORD_RESET: '/public/auth/request-password-reset', // POST public forgot-password request
  ADMIN_USERS: '/admin/users',               // PUT /admin/users/{id}/unlock
  ADMIN_PASSWORD_RESET_REQUESTS: '/admin/password-reset-requests', // GET/PUT pending staff reset requests

  // --- Results & Verification Module ---
  RESULTS: '/results',
  RESULTS_PENDING_VERIFICATION: '/results/pending-verification',
  RESULTS_MY_RESULTS: '/results/my-results',

  // --- Sample Collection Module ---
  COLLECTION: '/collection',
  COLLECTION_ORDER: '/collection/order',
  COLLECTION_LINK: '/collection/link',
  COLLECTION_RECEIVE: '/collection/receive',
  COLLECTION_RECEIVE_ALL: '/collection/receive-all',
  COLLECTION_REJECT: '/collection/reject',
  COLLECTION_PENDING: '/collection/pending',

  // --- Dashboard Module ---
  DASHBOARD_ADMIN_STATS: '/dashboard/admin-stats', // GET live admin operational metrics
  DASHBOARD_ANALYTICS: '/dashboard/analytics',     // GET live analytics datasets with ?startDate=&endDate=
  DASHBOARD_AI_REPORT: '/dashboard/ai-report',     // POST generate Gemini AI structured PDF analytics report

  // --- Reports Module (FR-7 / E3) ---
  REPORTS: '/reports',
  REPORTS_BY_RESULT: '/reports/result',
  REPORTS_BY_BARCODE: '/reports/by-barcode',
  REPORTS_RECENT: '/reports/recent',

  // --- Notifications Module (FR-8.3, FR-8.6) ---
  NOTIFICATIONS: '/notifications',
  NOTIFICATIONS_UNREAD_COUNT: '/notifications/unread-count',
  NOTIFICATIONS_READ_ALL: '/notifications/read-all',
};

// All role names used for permission checks in the UI
export const ROLES = {
  ADMIN: 'ADMIN',
  LAB_TECHNICIAN: 'LAB_TECHNICIAN',
  SENIOR_LAB_TECHNICIAN: 'SENIOR_LAB_TECHNICIAN',
  RECEPTIONIST: 'RECEPTIONIST',
};
