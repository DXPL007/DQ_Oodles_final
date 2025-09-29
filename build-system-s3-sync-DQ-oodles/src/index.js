// Main entry point for the build and sync system
import { S3Client } from './aws/s3Client.js';
import { SyncManager } from './sync/syncManager.js';

export { S3Client, SyncManager };

// Re-export types for JSDoc
export * from './types/index.js';