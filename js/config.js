/* FileEase runtime configuration.
   Set FILEEASE_API to the base URL of the optional processing
   server (see README.md). When null, server-engine tools show an
   honest "not configured" status instead of failing silently. */
window.FILEEASE_CONFIG = {
  API_URL: null,            // e.g. 'https://api.fileease.example.com'
  MAX_FILE_SIZE: 100 * 1024 * 1024,
  RETENTION_MINUTES: 60     // documented server-side temp-file retention
};