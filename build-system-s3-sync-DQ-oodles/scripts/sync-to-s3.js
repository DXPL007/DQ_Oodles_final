import AWS from 'aws-sdk';
import { SyncManager } from '../src/sync/syncManager.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function makeS3Client() {
  const region = process.env.AWS_REGION || 'us-east-1';

  // Use actual credentials if set, else anonymous credentials for public bucket
  const credentials = (process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY)
    ? new AWS.Credentials(process.env.AWS_ACCESS_KEY_ID, process.env.AWS_SECRET_ACCESS_KEY)
    : new AWS.Credentials(null, null, null);

  return new AWS.S3({
    region,
    credentials,
  });
}

async function main() {
  if (process.env.S3_SYNC_ENABLED === 'false') {
    console.log('⏭️  S3 sync disabled via S3_SYNC_ENABLED=false');
    return;
  }

  console.log('🚀 Starting S3 sync process...\n');

  const bucketName = process.env.S3_BUCKET_NAME || 'digtalqcubesbucket';
  if (!bucketName) {
    console.error('❌ S3_BUCKET_NAME environment variable is required');
    process.exit(1);
  }

  try {
    const s3Client = makeS3Client();
    const syncManager = new SyncManager(s3Client);

    const syncOptions = {
      sourcePath: path.resolve(__dirname, '../dist'),
      destinationPath: '/',
      recursive: true,
      exclude: [
        '\\.DS_Store$',
        'node_modules/',
        '\\.git/',
        'tmp_.*',
      ],
    };

    console.log(`📁 Syncing from: ${syncOptions.sourcePath}`);
    console.log(`🪣 Syncing to S3 bucket: ${bucketName}`);
    console.log(`🌍 AWS Region: ${process.env.AWS_REGION || 'us-east-1'}\n`);

    const statuses = await syncManager.syncFiles(syncOptions);

    const completed = statuses.filter(s => s.status === 'completed').length;
    const failed = statuses.filter(s => s.status === 'failed').length;
    const skipped = statuses.filter(s => s.status === 'skipped').length;

    console.log('\n📊 Sync Summary:');
    console.log(`✅ Completed: ${completed}`);
    console.log(`⏭️  Skipped: ${skipped}`);
    console.log(`❌ Failed: ${failed}`);

    if (failed > 0) {
      console.log('\n❌ Failed files:');
      statuses
        .filter(s => s.status === 'failed')
        .forEach(status => {
          console.log(`  - ${status.file}: ${status.error}`);
        });
    }

    console.log('\n🎉 Sync process completed!');

    if (failed > 0) {
      process.exit(1);
    }
  } catch (error) {
    console.error('💥 Sync process failed:', error.message);
    process.exit(1);
  }
}

main();
