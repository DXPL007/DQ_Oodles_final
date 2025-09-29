// CommonJS version of the sync script (alternative if ES modules cause issues)
const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config();

class S3Client {
    constructor(bucketName) {
        this.bucketName = bucketName;
        this.s3 = new AWS.S3({
            region: process.env.AWS_REGION,
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
            },
        });
    }

    async uploadFile(key, body) {
        let contentType = 'application/octet-stream';
        const ext = path.extname(key).toLowerCase();

        if (ext === '.js' || ext === '.jsx') {
            contentType = 'application/javascript';
        } else if (ext === '.json') {
            contentType = 'application/json';
        } else if (ext === '.css') {
            contentType = 'text/css';
        } else if (ext === '.html') {
            contentType = 'text/html';
        }

        const params = {
            Bucket: this.bucketName,
            Key: key,
            Body: body,
            ContentType: contentType,
        };

        return this.s3.upload(params).promise();
    }

    async listFiles(prefix = '') {
        const params = {
            Bucket: this.bucketName,
            Prefix: prefix,
        };

        const data = await this.s3.listObjectsV2(params).promise();
        return data.Contents || [];
    }
}

class SyncManager {
    constructor(s3Client) {
        this.s3Client = s3Client;
    }

    async syncFiles(options) {
        const localFolder = options.sourcePath;
        const statuses = [];
        const exclude = options.exclude;

        try {
            const files = this.getAllFiles(localFolder);

            // Get S3 file list for incremental sync
            const s3Files = await this.s3Client.listFiles('');
            console.log(`Found ${s3Files.length} files in S3`);

            const s3FileMap = new Map();
            s3Files.forEach(obj => {
                if (obj.Key && obj.LastModified && obj.Size !== undefined) {
                    s3FileMap.set(obj.Key, {
                        size: obj.Size,
                        lastModified: obj.LastModified,
                        etag: obj.ETag
                    });
                }
            });

            for (const filePath of files) {
                const key = path.relative(localFolder, filePath).replace(/\\/g, '/');

                if (this.shouldExclude(key, exclude)) {
                    statuses.push({ file: key, status: 'skipped' });
                    continue;
                }

                const stat = fs.statSync(filePath);
                const s3Meta = s3FileMap.get(key);

                // Incremental: skip if file exists and is unchanged
                let shouldSkip = false;
                if (s3Meta && s3Meta.size === stat.size) {
                    const fileContent = fs.readFileSync(filePath);
                    const localHash = crypto.createHash('md5').update(fileContent).digest('hex');

                    // S3 ETag is quoted, e.g. "abc123..."
                    const s3ETag = s3Meta.etag?.replace(/"/g, '');
                    if (s3ETag && s3ETag === localHash) {
                        shouldSkip = true;
                    } else if (
                        s3Meta.lastModified &&
                        Math.abs(new Date(stat.mtime).getTime() - s3Meta.lastModified.getTime()) < 2000
                    ) {
                        // Fallback to mtime if ETag not available or doesn't match
                        shouldSkip = true;
                    }
                }

                if (shouldSkip) {
                    statuses.push({ file: key, status: 'skipped' });
                    continue;
                }

                try {
                    const fileContent = fs.readFileSync(filePath);
                    await this.s3Client.uploadFile(key, fileContent);
                    statuses.push({ file: key, status: 'completed' });
                    console.log(`✅ Uploaded: ${key}`);
                } catch (err) {
                    statuses.push({ file: key, status: 'failed', error: err.message });
                    console.error(`❌ Failed to upload ${key}: ${err.message}`);
                }
            }
        } catch (error) {
            console.error(`Error during synchronization: ${error.message}`);
        }

        return statuses;
    }

    shouldExclude(file, excludePatterns) {
        if (!excludePatterns) return false;
        return excludePatterns.some(pattern => new RegExp(pattern).test(file));
    }

    getAllFiles(dir, fileList = []) {
        const files = fs.readdirSync(dir);
        files.forEach((file) => {
            const filePath = path.join(dir, file);
            if (fs.statSync(filePath).isDirectory()) {
                this.getAllFiles(filePath, fileList);
            } else {
                fileList.push(filePath);
            }
        });
        return fileList;
    }
}

async function main() {
    console.log('🚀 Starting S3 sync process...\n');

    // Validate environment variables
    const bucketName = process.env.S3_BUCKET_NAME;
    if (!bucketName) {
        console.error('❌ S3_BUCKET_NAME environment variable is required');
        process.exit(1);
    }

    if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
        console.error('❌ AWS credentials (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY) are required');
        process.exit(1);
    }

    if (!process.env.AWS_REGION) {
        console.error('❌ AWS_REGION environment variable is required');
        process.exit(1);
    }

    try {
        // Initialize S3 client and sync manager
        const s3Client = new S3Client(bucketName);
        const syncManager = new SyncManager(s3Client);

        // Sync options for the dist directory
        const syncOptions = {
            sourcePath: path.resolve(__dirname, '../dist'),
            destinationPath: '/',
            recursive: true,
            exclude: [
                '\\.DS_Store$',
                'node_modules/',
                '\\.git/',
                'tmp_.*'
            ]
        };

        console.log(`📁 Syncing from: ${syncOptions.sourcePath}`);
        console.log(`🪣 Syncing to S3 bucket: ${bucketName}`);
        console.log(`🌍 AWS Region: ${process.env.AWS_REGION}\n`);

        // Perform the sync
        const statuses = await syncManager.syncFiles(syncOptions);

        // Report results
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