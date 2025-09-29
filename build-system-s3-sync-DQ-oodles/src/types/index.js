// Type definitions for the sync system

/**
 * @typedef {Object} FileSyncOptions
 * @property {string} sourcePath - Source directory path
 * @property {string} destinationPath - Destination path in S3
 * @property {boolean} recursive - Whether to sync recursively
 * @property {string[]} [exclude] - Array of regex patterns to exclude
 */

/**
 * @typedef {Object} SyncStatus
 * @property {string} file - File path
 * @property {'completed'|'failed'|'skipped'} status - Sync status
 * @property {string} [error] - Error message if failed
 */

export {};