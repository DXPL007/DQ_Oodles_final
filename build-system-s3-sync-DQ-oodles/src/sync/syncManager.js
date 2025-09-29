import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

function shouldExclude(file, excludePatterns) {
    if (!excludePatterns) return false;
    return excludePatterns.some(pattern => new RegExp(pattern).test(file));
}

export class SyncManager {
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
                
                if (shouldExclude(key, exclude)) {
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